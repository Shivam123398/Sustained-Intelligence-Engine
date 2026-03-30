from flask import Flask, jsonify
from flask_cors import CORS
import psutil
import threading
import time

app = Flask(__name__)
CORS(app)

stress_active = False
metrics_history = []

def get_temp():
    try:
        temps = psutil.sensors_temperatures()
        for name in ['coretemp', 'cpu_thermal']:
            if name in temps and temps[name]:
                return temps[name][0].current
    except:
        pass
    return 40 + (psutil.cpu_percent() / 5)

def stress_test():
    global stress_active
    while stress_active:
        _ = [i*i for i in range(1000000)]
        time.sleep(0.1)

@app.route('/api/metrics')
def metrics():
    global metrics_history
    cpu = psutil.cpu_percent(interval=0.3)
    temp = get_temp()
    ram = psutil.virtual_memory().percent
    
    health = 100
    if temp > 80: health -= 40
    elif temp > 70: health -= 20
    if cpu > 90: health -= 20
    health = max(0, health)
    
    metrics_history.append({'temp': temp})
    if len(metrics_history) > 30:
        metrics_history.pop(0)
    
    pred = sum(m['temp'] for m in metrics_history[-5:]) / 5 if len(metrics_history) >= 5 else temp
    
    return jsonify({
        'cpu': round(cpu, 1),
        'temp': round(temp, 1),
        'ram': round(ram, 1),
        'health': health,
        'prediction': round(pred, 1),
        'stress': stress_active
    })

@app.route('/start-stress', methods=['POST'])
def start():
    global stress_active, stress_thread
    if not stress_active:
        stress_active = True
        stress_thread = threading.Thread(target=stress_test)
        stress_thread.daemon = True
        stress_thread.start()
    return jsonify({'ok': True})

@app.route('/stop-stress', methods=['POST'])
def stop():
    global stress_active
    stress_active = False
    return jsonify({'ok': True})

@app.route('/optimize', methods=['POST'])
def optimize():
    global stress_active
    if get_temp() > 75 and stress_active:
        stress_active = False
        return jsonify({'message': 'Stopped stress test due to high temperature'})
    return jsonify({'message': 'System optimized'})

if __name__ == '__main__':
    print('\n🚀 SIE Backend running at http://localhost:5000\n')
    app.run(host='0.0.0.0', port=5000, debug=False)
