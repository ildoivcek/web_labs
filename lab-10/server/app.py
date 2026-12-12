from flask import Flask, jsonify, request
from flask_cors import CORS
import time

app = Flask(__name__)
CORS(app)

items = [
    {"id": 1, "name": "Fluffy Hay Feeder", "type": "Accessory", "price": 15.99, "image": "🌿"},
    {"id": 2, "name": "Organic Meadow Grass", "type": "Food", "price": 9.99, "image": "🌾"},
    {"id": 3, "name": "Ceramic Carrot Bowl", "type": "Accessory", "price": 12.50, "image": "🥕"},
    {"id": 4, "name": "Willow Tunnel Toy", "type": "Toy", "price": 18.00, "image": "🪵"},
    {"id": 5, "name": "Dandelion Leaf Crunch", "type": "Food", "price": 7.50, "image": "🌼"},
    {"id": 6, "name": "Soft Fleece Mat", "type": "Accessory", "price": 22.99, "image": "🛏️"}
]

@app.route('/api/items', methods=['GET'])
def get_items():
    time.sleep(0.5)  
    item_type = request.args.get('type')
    if item_type:
        filtered = [item for item in items if item['type'].lower() == item_type.lower()]
        return jsonify(filtered)
    return jsonify(items)

@app.route('/api/items/<int:item_id>', methods=['GET'])
def get_item(item_id):
    time.sleep(0.3)
    item = next((i for i in items if i['id'] == item_id), None)
    if item:
        return jsonify(item)
    return jsonify({"error": "Not found"}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5001)