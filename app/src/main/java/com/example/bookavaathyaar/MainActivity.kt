package com.example.bookavaathyaar

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.enableEdgeToEdge

class MainActivity : ComponentActivity() {
    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val webView = WebView(this)

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            useWideViewPort = true
            loadWithOverviewMode = true
            builtInZoomControls = true
            displayZoomControls = false
            allowFileAccess = true
            setSupportMultipleWindows(false)
        }

        webView.webChromeClient = WebChromeClient()

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val uri = request.url
                if (uri.path?.endsWith(".pdf", ignoreCase = true) == true) {
                    openPdfExternallyOrInWebView(view, uri)
                    return true
                }
                return false
            }

            override fun onPageFinished(view: WebView, url: String?) {
                super.onPageFinished(view, url)
                injectMobilePdfViewerIfNeeded(view)
            }
        }

        webView.setDownloadListener { url, _, _, mimeType, _ ->
            val uri = Uri.parse(url)
            if (mimeType.equals("application/pdf", ignoreCase = true) ||
                uri.path?.endsWith(".pdf", ignoreCase = true) == true
            ) {
                openPdfExternallyOrInWebView(webView, uri)
            } else {
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, uri))
                } catch (_: ActivityNotFoundException) {
                }
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })

        setContentView(webView)
        webView.loadUrl("https://bookavaathyaartest.onrender.com")
    }

    private fun openPdfExternallyOrInWebView(webView: WebView, pdfUri: Uri) {
        val isRemoteUrl = pdfUri.scheme.equals("http", ignoreCase = true) ||
            pdfUri.scheme.equals("https", ignoreCase = true)

        if (isRemoteUrl) {
            try {
                startActivity(Intent(Intent.ACTION_VIEW, pdfUri))
                return
            } catch (_: ActivityNotFoundException) {
            }
        }

        try {
            val intent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(pdfUri, "application/pdf")
                flags = Intent.FLAG_ACTIVITY_NO_HISTORY or Intent.FLAG_GRANT_READ_URI_PERMISSION
            }
            startActivity(intent)
        } catch (_: ActivityNotFoundException) {
            val docsViewerUrl =
                "https://docs.google.com/gview?embedded=true&url=${Uri.encode(pdfUri.toString())}"
            webView.loadUrl(docsViewerUrl)
        }
    }

    private fun injectMobilePdfViewerIfNeeded(webView: WebView) {
        val script = """
            (function() {
                if (document.getElementById('pdf-viewer-container')) return;
                var iframe = document.querySelector('iframe.guide-viewer');
                if (!iframe) return;
                var pdfUrl = iframe.getAttribute('src');
                if (!pdfUrl || pdfUrl.toLowerCase().indexOf('.pdf') === -1) return;
                if (iframe.dataset.pdfUpgraded === 'true') return;
                iframe.dataset.pdfUpgraded = 'true';

                var container = document.createElement('div');
                container.id = 'pdf-viewer-container';
                container.className = 'guide-viewer';
                container.style.cssText = 'background:#1a1a1a;overflow:auto;-webkit-overflow-scrolling:touch;padding:12px;display:block;width:100%;height:min(78vh,1000px);min-height:60vh;border:1px solid rgba(255,255,255,0.1);border-radius:16px;';

                var loading = document.createElement('div');
                loading.style.cssText = 'display:flex;align-items:center;justify-content:center;min-height:240px;color:#B0B0B0;font-size:0.95rem;';
                loading.textContent = 'Loading PDF guide...';
                container.appendChild(loading);

                var pages = document.createElement('div');
                pages.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:14px;';
                container.appendChild(pages);

                iframe.parentNode.replaceChild(container, iframe);

                function renderWithPdfJs() {
                    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                    window.pdfjsLib.getDocument(pdfUrl).promise.then(function(pdfDoc) {
                        var availableWidth = Math.max(container.clientWidth - 24, 260);
                        var outputScale = Math.min(window.devicePixelRatio || 1, 2.5);
                        var chain = Promise.resolve();
                        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
                            chain = chain.then(function() {
                                return pdfDoc.getPage(pageNum).then(function(page) {
                                    var unscaled = page.getViewport({ scale: 1 });
                                    var viewport = page.getViewport({ scale: availableWidth / unscaled.width });
                                    var wrapper = document.createElement('div');
                                    wrapper.style.cssText = 'background:#fff;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,0.45);overflow:hidden;';
                                    var canvas = document.createElement('canvas');
                                    canvas.style.display = 'block';
                                    canvas.width = Math.floor(viewport.width * outputScale);
                                    canvas.height = Math.floor(viewport.height * outputScale);
                                    canvas.style.width = Math.floor(viewport.width) + 'px';
                                    canvas.style.height = Math.floor(viewport.height) + 'px';
                                    wrapper.appendChild(canvas);
                                    pages.appendChild(wrapper);
                                    var ctx = canvas.getContext('2d');
                                    var transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;
                                    return page.render({ canvasContext: ctx, transform: transform, viewport: viewport }).promise;
                                });
                            });
                        }
                        return chain;
                    }).then(function() {
                        loading.style.display = 'none';
                    }).catch(function() {
                        loading.textContent = 'Tap "open it directly" below to view the PDF.';
                    });
                }

                if (window.pdfjsLib) {
                    renderWithPdfJs();
                } else {
                    var s = document.createElement('script');
                    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
                    s.onload = renderWithPdfJs;
                    s.onerror = function() {
                        loading.textContent = 'Tap "open it directly" below to view the PDF.';
                    };
                    document.head.appendChild(s);
                }
            })();
        """.trimIndent()
        webView.evaluateJavascript(script, null)
    }
}
