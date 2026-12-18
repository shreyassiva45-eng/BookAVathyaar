package com.example.bookavaathyaartest

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.view.ViewGroup
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
                WebViewScreen(
                    url = "https://bookavaathyaartest.onrender.com",
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(innerPadding)
                )
            }
        }
    }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
fun WebViewScreen(url: String, modifier: Modifier = Modifier) {
    AndroidView(
        modifier = modifier,
        factory = { context ->
            WebView(context).apply {
                layoutParams = ViewGroup.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT
                )
                webChromeClient = WebChromeClient()
                webViewClient = object : WebViewClient() {
                    override fun shouldOverrideUrlLoading(
                        view: WebView,
                        request: WebResourceRequest
                    ): Boolean {
                        val uri = request.url
                        if (uri.path?.endsWith(".pdf", ignoreCase = true) == true) {
                            openPdfUri(context, view, uri)
                            return true
                        }
                        return false
                    }
                }

                setDownloadListener { downloadUrl, _, _, mimeType, _ ->
                    val uri = Uri.parse(downloadUrl)
                    if (mimeType.equals("application/pdf", ignoreCase = true) ||
                        uri.path?.endsWith(".pdf", ignoreCase = true) == true
                    ) {
                        openPdfUri(context, this, uri)
                    } else {
                        try {
                            context.startActivity(Intent(Intent.ACTION_VIEW, uri))
                        } catch (_: ActivityNotFoundException) {
                        }
                    }
                }

                settings.apply {
                    javaScriptEnabled = true
                    domStorageEnabled = true
                    useWideViewPort = true
                    loadWithOverviewMode = true
                    builtInZoomControls = true
                    displayZoomControls = false
                    allowFileAccess = true
                    setSupportMultipleWindows(false)
                }
            }
        },
        update = { webView ->
            webView.loadUrl(url)
        }
    )
}

private fun openPdfUri(context: Context, webView: WebView, pdfUri: Uri) {
    val isRemoteUrl = pdfUri.scheme.equals("http", ignoreCase = true) ||
        pdfUri.scheme.equals("https", ignoreCase = true)

    if (isRemoteUrl) {
        try {
            context.startActivity(Intent(Intent.ACTION_VIEW, pdfUri))
            return
        } catch (_: ActivityNotFoundException) {
        }
    }

    try {
        val intent = Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(pdfUri, "application/pdf")
            flags = Intent.FLAG_ACTIVITY_NO_HISTORY or Intent.FLAG_GRANT_READ_URI_PERMISSION
        }
        context.startActivity(intent)
    } catch (_: ActivityNotFoundException) {
        val docsViewerUrl =
            "https://docs.google.com/gview?embedded=true&url=${Uri.encode(pdfUri.toString())}"
        webView.loadUrl(docsViewerUrl)
    }
}
