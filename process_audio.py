from pydub import AudioSegment
import os

# Configuration
source_file = "20251217_173000_3314df98_mp3.mp3"
output_file = "shadowing_practice.mp3"
start_time = (24 * 60 + 56) * 1000 # 24:56 in milliseconds
end_time = (25 * 60 + 41) * 1000   # 25:41 in milliseconds
fade_duration = 1000               # 1 second

def process_audio():
    print(f"Loading {source_file}...")
    try:
        audio = AudioSegment.from_mp3(source_file)
    except Exception as e:
        print(f"Error loading file: {e}")
        return

    print("Trimming audio...")
    extracted = audio[start_time:end_time]

    print("Applying fade in/out...")
    processed = extracted.fade_in(fade_duration).fade_out(fade_duration)

    print(f"Exporting to {output_file}...")
    processed.export(output_file, format="mp3")
    print("Done!")

if __name__ == "__main__":
    if not os.path.exists(source_file):
        print(f"Error: Source file '{source_file}' not found.")
    else:
        process_audio()
