from pydub import AudioSegment

# 1. 파일 불러오기 (파일 경로를 실제 파일 위치로 수정하세요)
file_path = "20251216_173000_9026d559_mp3.mp3" 
audio = AudioSegment.from_mp3(file_path)

# 2. 시간 설정 (밀리초 단위: 1초 = 1000)
start_time = 25 * 60 * 1000  # 25분 0초
end_time = (25 * 60 + 50) * 1000  # 25분 50초

# 3. 구간 자르기
extracted_segment = audio[start_time:end_time]

# 4. 파일 저장하기
extracted_segment.export("extracted_2500_2550.mp3", format="mp3")

print("파일 추출이 완료되었습니다: extracted_2500_2550.mp3")