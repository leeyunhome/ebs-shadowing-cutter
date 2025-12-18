import whisper
import json
import os

# Configuration
audio_file = "shadowing_player/shadowing_practice.mp3"
output_file = "shadowing_player/script.json"
model_name = "base" # 'base', 'small', 'medium', 'large'

def transcribe():
    print(f"Loading Whisper model '{model_name}'...")
    try:
        model = whisper.load_model(model_name)
    except Exception as e:
        print(f"Error loading model: {e}")
        return

    if not os.path.exists(audio_file):
        print(f"Error: Audio file '{audio_file}' not found.")
        return

    print(f"Transcribing '{audio_file}'...")
    result = model.transcribe(audio_file)
    
    # Format for our player
    # Player expects: { "time": seconds, "actor": "Unknown", "text": "..." }
    script_data = []
    
    # Add an opening line
    script_data.append({
        "time": 0,
        "actor": "Info",
        "text": "🎵 Transcript Generated via AI (Whisper)"
    })

    for segment in result["segments"]:
        script_data.append({
            "time": segment["start"],
            "actor": "Speaker", # Whisper doesn't identify speakers by default
            "text": segment["text"].strip()
        })

    print(f"Saving to '{output_file}'...")
    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(script_data, f, indent=4, ensure_ascii=False)
    
    print("Done! Refresh the player to see the new script.")

if __name__ == "__main__":
    transcribe()
