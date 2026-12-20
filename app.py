import os
import math
from flask import Flask, render_template, request, redirect, url_for, flash, jsonify
from flask_login import LoginManager, login_user, login_required, logout_user, current_user
from werkzeug.security import generate_password_hash, check_password_hash
from sqlalchemy import text
from models import db, User, Booking
import json
import random
from datetime import datetime

app = Flask(__name__)
app.config['SECRET_KEY'] = 'purohit_super_secret_key_123!'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///purohit.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# Canonical Pooja names and synonyms map for matching
POOJA_CANONICAL = [
    'Ayudha Pooja','Ayyappa Swamy Pooja','Bhagavathi Seva','Bhoomi Pooja','Chandi Parayanam (Saptashati)',
    'Ganapathi Pooja','Krishna Jayanthi Pooja (Janmashtami)','Lakshmi Pooja','Lalitha Sahasranama Pooja','New Business/Office Opening Pooja',
    'New Vehicle Pooja','Punyaha Vachanam','Rudrabhishekam','Samaradhanai Pooja','Saraswathi Pooja','Sathyanarayana Swamy Pooja',
    'Srimad Bhagavatam Parayanam','Sumangali Pooja','Vara Lakshmi Pooja','Vasakal Pooja (Nilai Vasal Pooja)','Veda Parayanam'
]

# Simple synonyms mapping (lowercased) to include common short forms.
POOJA_SYNONYMS = {
    'ayyappa swamy pooja': ['ayyapa pooja','shasta pooja','iyyapa pooja','ayyappa pooja'],
    'krishna jayanthi pooja (janmashtami)': ['krishna jayanthi','janmashtami','janmashtami pooja'],
    'new business/office opening pooja': ['new business pooja','office opening pooja','business opening'],
    'new vehicle pooja': ['vehicle pooja','new vehicle'],
    'sathyanarayana swamy pooja': ['sathyanarayana pooja','sathyanarayana swamy'],
}

login_manager = LoginManager()
login_manager.login_view = 'auth_portal'
login_manager.init_app(app)

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

def calculate_distance(lat1, lon1, lat2, lon2):
    if None in [lat1, lon1, lat2, lon2]:
        return float('inf')
    R = 6371  # Earth radius in kilometers
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2) * math.sin(dlat / 2) +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(dlon / 2) * math.sin(dlon / 2))
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

@app.route('/')
def index():
    if current_user.is_authenticated:
        if current_user.role == 'normal':
            return redirect(url_for('normal_dashboard'))
        else:
            return redirect(url_for('priest_dashboard'))
    return redirect(url_for('auth_portal'))

@app.route('/pooja-guides')
def pooja_guides():
    return render_template('pooja_guides.html')

@app.route('/pooja-guides/yajur-veda-yajnopaveetha-dharanam')
def yajur_veda_guide():
    return render_template('pooja_guide_viewer.html')

@app.route('/japa-mala')
def japa_mala():
    return render_template('japa_mala.html')

@app.route('/auth', methods=['GET', 'POST'])
def auth_portal():
    if request.method == 'POST':
        action = request.form.get('action')
        if action == 'login':
            email = request.form.get('email')
            password = request.form.get('password')
            user = User.query.filter_by(email=email).first()
            if user and check_password_hash(user.password_hash, password):
                login_user(user)
                if user.role == 'normal':
                    return redirect(url_for('normal_dashboard'))
                else:
                    return redirect(url_for('priest_dashboard'))
            flash('Invalid email or password', 'error')
        elif action == 'signup':
            name = request.form.get('name')
            email = request.form.get('email')
            password = request.form.get('password')
            role = request.form.get('role') # 'normal' or 'priest'
            gotra = request.form.get('gotra_brahmin') or request.form.get('gotra_non_brahmin')
            sutra = request.form.get('sutra')
            veda = request.form.get('veda')
            gender = request.form.get('gender')
            sampradaya = request.form.get('sampradaya')
            selected_languages = request.form.getlist('languages')
            languages = ', '.join(selected_languages) if selected_languages else request.form.get('languages_text')
            
            user = User.query.filter_by(email=email).first()
            if user:
                flash('Email address already exists', 'error')
                return redirect(url_for('auth_portal'))
                
            new_user = User(
                email=email, name=name, password_hash=generate_password_hash(password, method='scrypt'),
                role=role, gotra=gotra, sutra=sutra, veda=veda, gender=gender,
                sampradaya=sampradaya, languages=languages,
                latitude=request.form.get('lat', type=float),
                longitude=request.form.get('lng', type=float)
            )
            if role == 'priest':
                raw_functions = request.form.get('functions')
                selected_poojas = request.form.getlist('poojas')
                try:
                    func_list = json.loads(raw_functions) if raw_functions else []
                    if not isinstance(func_list, list):
                        func_list = []
                except Exception:
                    func_list = []
                existing_names = {
                    item.get('name', '').strip().lower()
                    for item in func_list
                    if isinstance(item, dict) and item.get('name')
                }
                for pooja_item in selected_poojas:
                    if pooja_item.strip().lower() not in existing_names:
                        func_list.append({'name': pooja_item, 'days': '1', 'amount': '2100'})
                        existing_names.add(pooja_item.strip().lower())
                new_user.functions_rituals = json.dumps(func_list) if func_list else raw_functions
                
            db.session.add(new_user)
            db.session.commit()
            login_user(new_user)
            if role == 'normal':
                return redirect(url_for('normal_dashboard'))
            else:
                return redirect(url_for('priest_dashboard'))
                
    return render_template('auth.html')

@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('auth_portal'))

# --- NORMAL USER ROUTES ---
@app.route('/dashboard')
@login_required
def normal_dashboard():
    if current_user.role != 'normal': return redirect(url_for('index'))
    
    user_lat = request.args.get('lat', type=float)
    user_lng = request.args.get('lng', type=float)
    # Optional search/filter parameters from Sankalpa & Filter Bar
    pooja = (request.args.get('pooja') or '').strip()
    veda = (request.args.get('veda') or '').strip()
    sutra = (request.args.get('sutra') or '').strip()
    gotra = (request.args.get('gotra') or '').strip()
    sampradaya = (request.args.get('sampradaya') or '').strip()
    language = (request.args.get('language') or '').strip()
    
    priests = User.query.filter_by(role='priest').all()

    # If a pooja filter is provided, filter priests who offer that ritual.
    def priest_offers(p, pooja_name):
        if not p.functions_rituals:
            return False
        target_lower = pooja_name.strip().lower()
        accepted = {target_lower}
        if target_lower in POOJA_SYNONYMS:
            accepted.update(POOJA_SYNONYMS[target_lower])
        for canonical, syns in POOJA_SYNONYMS.items():
            if target_lower in syns:
                accepted.add(canonical)
                accepted.update(syns)
        try:
            raw = p.functions_rituals
            data = json.loads(raw) if isinstance(raw, str) else raw
            if isinstance(data, list):
                for item in data:
                    if isinstance(item, dict) and 'name' in item and item['name'].strip().lower() in accepted:
                        return True
                    if isinstance(item, str) and item.strip().lower() in accepted:
                        return True
        except Exception:
            try:
                raw_lower = (p.functions_rituals or '').lower()
                return any(term in raw_lower for term in accepted)
            except Exception:
                return False
        return False

    if pooja:
        priests = [p for p in priests if priest_offers(p, pooja)]

    if veda:
        veda_key = veda.lower().replace('veda', '').strip()
        priests = [
            p for p in priests
            if p.veda and veda_key in p.veda.lower()
        ]

    if sutra and sutra.lower() != "other / don't know":
        sutra_key = sutra.lower()
        priests = [
            p for p in priests
            if p.sutra and sutra_key in p.sutra.lower()
        ]

    if sampradaya:
        samp_key = sampradaya.lower()
        priests = [
            p for p in priests
            if p.sampradaya and samp_key in p.sampradaya.lower()
        ]

    if language:
        lang_key = language.lower()
        priests = [
            p for p in priests
            if p.languages and lang_key in p.languages.lower()
        ]

    # If location provided, compute distance and sort
    if user_lat is not None and user_lng is not None:
        for p in priests:
            p.distance = calculate_distance(user_lat, user_lng, p.latitude, p.longitude)
        priests.sort(key=lambda x: x.distance)

    # Show priest cards when any search/filter or location query was performed
    show_priests = bool(pooja or veda or sutra or sampradaya or language or (user_lat is not None and user_lng is not None))

    return render_template(
        'normal_dashboard.html',
        priests=priests,
        user_lat=user_lat,
        user_lng=user_lng,
        show_priests=show_priests,
        search_pooja=pooja,
        search_veda=veda,
        search_sutra=sutra,
        search_gotra=gotra,
        search_sampradaya=sampradaya,
        search_language=language
    )

@app.route('/book_priest/<int:priest_id>', methods=['POST'])
@login_required
def book_priest(priest_id):
    if current_user.role != 'normal': return redirect(url_for('index'))
    date_str = request.form.get('date')
    ritual = request.form.get('ritual')
    address = request.form.get('address')
    amount = float(request.form.get('amount', '1000')) # Mock amount
    # Sankalpa details from booking form
    sankalpa_gotra = request.form.get('sankalpa_gotra')
    sankalpa_sutra = request.form.get('sankalpa_sutra')
    sankalpa_veda = request.form.get('sankalpa_veda')
    sankalpa_name = request.form.get('sankalpa_name')
    
    # Validate date is not in the past
    try:
        if 'T' in date_str:
            booking_date = datetime.strptime(date_str, '%Y-%m-%dT%H:%M')
            if booking_date < datetime.now():
                flash('Cannot book for past dates or times.', 'error')
                return redirect(url_for('normal_dashboard'))
        else:
            booking_date = datetime.strptime(date_str, '%Y-%m-%d')
            if booking_date.date() < datetime.now().date():
                flash('Cannot book for past dates.', 'error')
                return redirect(url_for('normal_dashboard'))
    except (ValueError, TypeError):
        flash('Invalid date format.', 'error')
        return redirect(url_for('normal_dashboard'))
    
    booking = Booking(
        normal_user_id=current_user.id,
        priest_id=priest_id,
        date=date_str,
        location_address=address,
        ritual=ritual,
        amount=amount,
        sankalpa_gotra=sankalpa_gotra,
        sankalpa_sutra=sankalpa_sutra,
        sankalpa_veda=sankalpa_veda,
        sankalpa_name=sankalpa_name,
        status='awaiting'
    )
    db.session.add(booking)
    db.session.commit()
    flash('Booking request sent successfully!', 'success')
    return redirect(url_for('my_bookings'))

@app.route('/my_bookings')
@login_required
def my_bookings():
    if current_user.role != 'normal': return redirect(url_for('index'))
    bookings = Booking.query.filter_by(normal_user_id=current_user.id).order_by(Booking.created_at.desc()).all()
    return render_template('normal_bookings.html', bookings=bookings)

@app.route('/booking/<int:booking_id>/finish', methods=['POST'])
@login_required
def finish_booking(booking_id):
    booking = Booking.query.get_or_404(booking_id)
    if booking.normal_user_id == current_user.id:
        booking.is_finished = True
        booking.rating = request.form.get('rating')
        booking.review_comment = request.form.get('review')
        db.session.commit()
    return redirect(url_for('my_bookings'))

# --- PRIEST USER ROUTES ---
@app.route('/priest_dashboard')
@login_required
def priest_dashboard():
    if current_user.role != 'priest': return redirect(url_for('index'))
    bookings = Booking.query.filter_by(priest_id=current_user.id).order_by(Booking.created_at.desc()).all()
    return render_template('priest_dashboard.html', bookings=bookings)

@app.route('/booking/<int:booking_id>/update_status', methods=['POST'])
@login_required
def update_booking_status(booking_id):
    if current_user.role != 'priest': return redirect(url_for('index'))
    booking = Booking.query.get_or_404(booking_id)
    if booking.priest_id == current_user.id:
        action = request.form.get('action') # 'accept', 'reject'
        if action == 'accept':
            booking.status = 'confirmed'
            # Generate OTP
            booking.otp = str(random.randint(1000, 9999))
        elif action == 'reject':
            booking.status = 'rejected'
            # Trigger refund logic in reality here
        db.session.commit()
    return redirect(url_for('priest_dashboard'))

@app.route('/booking/<int:booking_id>/track', methods=['POST'])
@login_required
def track_booking(booking_id):
    if current_user.role != 'priest': return redirect(url_for('index'))
    booking = Booking.query.get_or_404(booking_id)
    if booking.priest_id == current_user.id:
        tracking_action = request.form.get('tracking_action') # 'start', 'reached', 'verify_otp'
        if tracking_action == 'start':
            booking.tracking_status = 'started'
        elif tracking_action == 'reached':
            booking.tracking_status = 'reached'
        elif tracking_action == 'verify_otp':
            submitted_otp = request.form.get('otp')
            if submitted_otp == booking.otp:
                booking.tracking_status = 'verified'
                flash('Function Started!', 'success')
            else:
                flash('Invalid OTP', 'error')
        db.session.commit()
    return redirect(url_for('priest_dashboard'))

@app.route('/booking/<int:booking_id>/update_location', methods=['POST'])
@login_required
def update_location(booking_id):
    booking = Booking.query.get_or_404(booking_id)
    if booking.priest_id == current_user.id:
        data = request.get_json()
        booking.priest_lat = data.get('lat')
        booking.priest_lng = data.get('lng')
        db.session.commit()
        return jsonify({'status': 'success'})
    return jsonify({'status': 'error'}), 403

@app.route('/booking/<int:booking_id>/get_location')
@login_required
def get_location(booking_id):
    booking = Booking.query.get_or_404(booking_id)
    # Check if the current user is the one who made the booking
    if booking.normal_user_id == current_user.id:
        return jsonify({
            'lat': booking.priest_lat,
            'lng': booking.priest_lng,
            'status': booking.tracking_status
        })
    return jsonify({'status': 'error'}), 403

def ensure_schema_columns():
    """Safely add new optional columns to existing SQLite tables without losing data."""
    try:
        user_cols = {
            row[1]
            for row in db.session.execute(text("PRAGMA table_info(user)")).fetchall()
        }
        if user_cols:
            if 'sampradaya' not in user_cols:
                db.session.execute(text("ALTER TABLE user ADD COLUMN sampradaya VARCHAR(50)"))
            if 'languages' not in user_cols:
                db.session.execute(text("ALTER TABLE user ADD COLUMN languages VARCHAR(200)"))

        booking_cols = {
            row[1]
            for row in db.session.execute(text("PRAGMA table_info(booking)")).fetchall()
        }
        if booking_cols:
            if 'sankalpa_gotra' not in booking_cols:
                db.session.execute(text("ALTER TABLE booking ADD COLUMN sankalpa_gotra VARCHAR(50)"))
            if 'sankalpa_sutra' not in booking_cols:
                db.session.execute(text("ALTER TABLE booking ADD COLUMN sankalpa_sutra VARCHAR(50)"))
            if 'sankalpa_veda' not in booking_cols:
                db.session.execute(text("ALTER TABLE booking ADD COLUMN sankalpa_veda VARCHAR(50)"))
            if 'sankalpa_name' not in booking_cols:
                db.session.execute(text("ALTER TABLE booking ADD COLUMN sankalpa_name VARCHAR(100)"))

        db.session.commit()
    except Exception:
        db.session.rollback()

def setup_db():
    with app.app_context():
        db.create_all()
        ensure_schema_columns()

setup_db()

if __name__ == '__main__':
    app.run(debug=True, port=5000)
