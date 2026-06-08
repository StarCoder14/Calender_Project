# database.py
# 데이터베이스 연동 코드

def get_dummy_events():
    """
    임시 데이터 형식입니다.
    나중에는 이 부분을 실제 DB에서 데이터를 가져오도록 수정해야 합니다.
    """
    return [
        {
            "id": 1,
            "title": "학교 개교기념일",
            "start": "2026-06-10",
            "type": "common",
            "author_code": "admin"
        },
        {
            "id": 2,
            "title": "1반 국어 수행평가",
            "start": "2026-06-15",
            "type": "class",
            "author_code": "Class01_Admin"
        }
    ]

def add_event(data):
    # 클라이언트에서 받은 데이터를 DB에 저장하는 로직
    pass