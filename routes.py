# routes.py
# 프론트엔드와 통신할 API 엔드포인트
from flask import render_template, jsonify, request
import database

def register_routes(app):
    # 기본 메인 화면
    @app.route('/')
    def index():
        return render_template('index.html')

    # 달력 데이터를 JSON으로 프론트엔드에 전달
    @app.route('/api/events', methods=['GET'])
    def get_events():
        events = database.get_dummy_events()
        return jsonify(events)

    # 새로운 일정 추가 (작성자 코드 확인 로직 필요)
    @app.route('/api/add_event', methods=['POST'])
    def api_add_event():
        data = request.json
        # TODO: 데이터 검증 및 작성자 코드(author_code) 확인 로직 구현
        database.add_event(data)
        return jsonify({"status": "success", "message": "일정이 추가되었습니다."})