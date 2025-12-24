
import os
import sys
import glob
from moviepy.editor import ImageClip, AudioFileClip, concatenate_videoclips

def create_video(image_path, audio_path, output_path):
    """
    Creates a video from a single image and an audio file.
    The image is set to the duration of the audio.
    """
    try:
        # Load Audio
        audio_clip = AudioFileClip(audio_path)
        audio_duration = audio_clip.duration
        
        # Load Image and set duration
        image_clip = ImageClip(image_path).set_duration(audio_duration)
        image_clip = image_clip.set_audio(audio_clip)
        
        # Set fps to something standard
        image_clip.fps = 24
        
        # Write Result
        image_clip.write_videofile(output_path, codec="libx264", audio_codec="aac")
        print(f"Successfully created video: {output_path}")
        return True
    
    except Exception as e:
        print(f"Error creating video: {str(e)}")
        return False

if __name__ == "__main__":
    if len(sys.argv) < 4:
        print("Usage: python stitch_video.py <image_path> <audio_path> <output_path>")
        sys.exit(1)
        
    image_file = sys.argv[1]
    audio_file = sys.argv[2]
    output_file = sys.argv[3]
    
    if not os.path.exists(image_file):
        print(f"Error: Image file not found at {image_file}")
        sys.exit(1)

    if not os.path.exists(audio_file):
        print(f"Error: Audio file not found at {audio_file}")
        sys.exit(1)
        
    create_video(image_file, audio_file, output_file)
