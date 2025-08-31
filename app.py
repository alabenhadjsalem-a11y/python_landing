from flask import Flask, request, jsonify, render_template, send_from_directory
from flask_cors import CORS
import uuid
import threading
import time
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# Enhanced UUID storage with expiration tracking
uuid_store = {}
UUID_LIVE_TIME = 900  # 15 minutes in seconds
CLEANUP_INTERVAL = 300  # Clean up every 5 minutes

@app.route('/')
def home():
    return render_template('redirection.html')

@app.route('/redirect', methods=['POST'])
def handle_post():
    # Generate unique ID and store with creation time and expiration
    unique_id = str(uuid.uuid4())
    creation_time = time.time()
    expiration_time = creation_time + UUID_LIVE_TIME
    
    uuid_store[unique_id] = {
        'creation_time': creation_time,
        'expiration_time': expiration_time,
        'client_ip': request.remote_addr,
        'accessed': False  # Track if URL has been accessed
    }
    
    print(f"Generated URL {unique_id} that expires at {datetime.fromtimestamp(expiration_time)}")
    
    return jsonify({
        'redirect_url': f"/unique/{unique_id}",
        'expires_in': UUID_LIVE_TIME
    })

@app.route('/unique/<unique_id>')
def serve_unique(unique_id):
    current_time = time.time()
    
    if unique_id in uuid_store:
        entry = uuid_store[unique_id]
        
        # Check if URL has expired
        if current_time > entry['expiration_time']:
            print(f"URL {unique_id} has expired")
            # Remove expired entry
            uuid_store.pop(unique_id, None)
            return render_template('404.html'), 410
        
        # Check if client IP matches (optional security measure)
        if request.remote_addr != entry['client_ip']:
            print(f"IP mismatch for URL {unique_id}")
            return render_template('404.html'), 403
        
        # Mark as accessed but don't invalidate yet
        if not entry['accessed']:
            uuid_store[unique_id]['accessed'] = True
            print(f"URL {unique_id} accessed for the first time")
        
        # Serve the content - URL remains valid until expiration
        return render_template('index.html', unique_id=unique_id)
    
    # URL not found in store
    return render_template('404.html'), 404

@app.route('/status/<unique_id>')
def check_status(unique_id):
    """Endpoint to check if a URL is still valid"""
    if unique_id in uuid_store:
        entry = uuid_store[unique_id]
        current_time = time.time()
        
        if current_time > entry['expiration_time']:
            return jsonify({
                'valid': False,
                'reason': 'expired',
                'expired_at': entry['expiration_time']
            })
        else:
            return jsonify({
                'valid': True,
                'created_at': entry['creation_time'],
                'expires_at': entry['expiration_time'],
                'expires_in': entry['expiration_time'] - current_time,
                'accessed': entry['accessed']
            })
    
    return jsonify({'valid': False, 'reason': 'not_found'})

def cleanup_expired_urls():
    """Background task to clean up expired URLs"""
    while True:
        current_time = time.time()
        expired_urls = [
            uid for uid, data in uuid_store.items() 
            if current_time > data['expiration_time']
        ]
        
        for uid in expired_urls:
            uuid_store.pop(uid, None)
            print(f"Cleaned up expired URL: {uid}")
        
        # Sleep for the cleanup interval
        time.sleep(CLEANUP_INTERVAL)

# Start the cleanup thread when the app starts
cleanup_thread = threading.Thread(target=cleanup_expired_urls, daemon=True)
cleanup_thread.start()

if __name__ == '__main__':
    app.run(debug=True)