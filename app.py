from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

rabbits = [
    {"id": 1, "name": "Marshmallow", "breed": "Lionhead", "age": 2, "diet": 5},
    {"id": 2, "name": "Clover", "breed": "Netherland Dwarf", "age": 1, "diet": 3},
    {"id": 3, "name": "Pumpkin", "breed": "Holland Lop", "age": 4, "diet": 6}
]
current_id = 4

# сортування радікс. 
def radix_sort_descending(arr):
    if not arr:
        return []
    result = arr.copy()
    max_val = max((r['diet'] for r in result), default=0)
    exp = 1
    
    while max_val // exp > 0:
        n = len(result)
        output = [0] * n
        count = [0] * 10
        
        for r in result:
            index = (r['diet'] // exp) % 10
            count[index] += 1
            
        for i in range(1, 10):
            count[i] += count[i - 1]
            
        for i in range(n - 1, -1, -1):
            index = (result[i]['diet'] // exp) % 10
            output[count[index] - 1] = result[i]
            count[index] -= 1
            
        result = output
        exp *= 10
        
    return result[::-1] # від найбільшого до найменшого

# гет
@app.route('/rabbits', methods=['GET'])
def get_rabbits():
    #зчитуємо
    search_query = request.args.get('search', '').lower()
    sort_needed = request.args.get('sort', 'false')
    
    filtered_rabbits = rabbits
    
    # пошук логіка
    if search_query:
        filtered_rabbits = [r for r in filtered_rabbits if search_query in r['name'].lower()]
        
    # сорт логіка
    if sort_needed == 'true':
        filtered_rabbits = radix_sort_descending(filtered_rabbits)
        
    # фронту дєм вде дж 
    return jsonify(filtered_rabbits)

@app.route('/rabbits', methods=['POST'])
def add_rabbit():
    global current_id
    data = request.json
    new_rabbit = {
        "id": current_id,
        "name": data.get('name'),
        "breed": data.get('breed'),
        "age": data.get('age'),
        "diet": data.get('diet')
    }
    rabbits.append(new_rabbit)
    current_id += 1
    return jsonify(new_rabbit), 201

@app.route('/rabbits/<int:rabbit_id>', methods=['PUT'])
def update_rabbit(rabbit_id):
    data = request.json
    for rabbit in rabbits:
        if rabbit['id'] == rabbit_id:
            rabbit['name'] = data.get('name')
            rabbit['breed'] = data.get('breed')
            rabbit['age'] = data.get('age')
            rabbit['diet'] = data.get('diet')
            return jsonify(rabbit)
    return jsonify({"error": "Not found"}), 404

if __name__ == '__main__':
    app.run(debug=True)