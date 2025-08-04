# Uncensored AI Chatbot - MythoMax-L2-13B-GGML

A powerful, uncensored AI chatbot application that uses the MythoMax-L2-13B-GGML model for character roleplay and storytelling. This application allows you to chat with preset characters, create custom characters, or import characters from Fandom Wiki pages.

## Features

- **Uncensored AI Responses**: Uses the MythoMax-L2-13B-GGML model for unrestricted conversations
- **Character Roleplay**: Pre-built character presets (AI Assistant, Storyteller, Therapist, Philosopher)
- **Custom Characters**: Create your own characters with custom descriptions and personalities
- **Fandom Wiki Integration**: Import character information directly from Fandom Wiki pages
- **Modern Web Interface**: Beautiful, responsive UI with real-time chat
- **Local Model**: Runs completely locally for privacy and uncensored responses

## Model Information

This application uses the **MythoMax-L2-13B-GGML** model from TheBloke:
- **Model**: [TheBloke/MythoMax-L2-13B-GGML](https://huggingface.co/TheBloke/MythoMax-L2-13B-GGML)
- **Available Files**: Multiple quantization levels (q2_K, q3_K_S, q3_K_M, q4_K_M, q5_K_M)
- **Format**: GGML (CPU + GPU inference)
- **License**: Llama 2 license

### Available Model Files

| File | Size | RAM Required | Quality |
|------|------|--------------|---------|
| mythomax-l2-13b.ggmlv3.q2_K.bin | 5.51 GB | 8.01 GB | Fastest, lowest quality |
| mythomax-l2-13b.ggmlv3.q3_K_S.bin | 5.66 GB | 8.16 GB | Fast, good quality |
| mythomax-l2-13b.ggmlv3.q3_K_M.bin | 6.31 GB | 8.81 GB | Balanced |
| mythomax-l2-13b.ggmlv3.q4_K_M.bin | 7.37 GB | 9.87 GB | Good quality |
| mythomax-l2-13b.ggmlv3.q5_K_M.bin | 8.76 GB | 11.26 GB | Best quality |

## System Requirements

- **Python**: 3.8 or higher
- **RAM**: Minimum 8GB (16GB recommended)
- **Storage**: At least 6GB free space for the model
- **OS**: Windows, macOS, or Linux
- **GPU**: Optional but recommended for faster inference

## Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd starchat
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open your web browser** and go to `http://localhost:5000`

## First-Time Setup

1. **Download the AI Model**
   - Click the "Download Model" button in the web interface
   - The application will automatically download the best available model file
   - This may take 10-30 minutes depending on your internet connection
   - The model will be saved to the `models/` directory

2. **Model Loading**
   - Once downloaded, the model will be loaded automatically
   - You'll see "Model loaded successfully" when ready
   - The chat interface will become active

## Alternative Download Methods

### Using Git LFS
```bash
# Make sure git-lfs is installed (https://git-lfs.com)
git lfs install

git clone https://huggingface.co/TheBloke/MythoMax-L2-13B-GGML

# If you want to clone without large files - just their pointers
GIT_LFS_SKIP_SMUDGE=1 git clone https://huggingface.co/TheBloke/MythoMax-L2-13B-GGML
```

### Using Hugging Face CLI
```bash
# Make sure hf CLI is installed: pip install -U "huggingface_hub[cli]"
hf download TheBloke/MythoMax-L2-13B-GGML
```

## Usage

### Basic Chat
1. Select a character from the sidebar or use the default AI Assistant
2. Type your message in the chat input
3. Press Enter or click Send to get a response

### Character Management

#### Using Preset Characters
- **AI Assistant**: Helpful, knowledgeable, and professional
- **Storyteller**: Creative, imaginative, and expressive
- **Therapist**: Compassionate, understanding, and supportive
- **Philosopher**: Thoughtful, analytical, and contemplative

#### Creating Custom Characters
1. Fill in the character details in the "Add Character" section:
   - **Name**: Character's name
   - **Description**: Background and description
   - **Personality**: Character traits and behavior
2. Click "Add Custom Character"
3. Select the new character from the character list

#### Importing from Wikipedia
1. Find a Wikipedia page for the character you want to import
2. Copy the Wikipedia URL (e.g., `https://en.wikipedia.org/wiki/Sherlock_Holmes`)
3. Paste the URL in the "From Wikipedia URL" field
4. Click "Add from Wiki"
5. The character will be automatically created with information from the Wikipedia page

### Advanced Features

#### Model Configuration
You can modify the model settings in `app.py`:
```python
model = Llama(
    model_path=model_file,
    n_ctx=2048,        # Context window size
    n_threads=4,       # Number of CPU threads
    n_gpu_layers=0     # Number of GPU layers (set higher if you have GPU)
)
```

#### Character Prompt Format
The application uses the Nous-Hermes Alpaca prompt format:
```
{system_prompt}

### Instruction:
{user_message}

### Response:
{ai_response}
```

## Model Performance

The Nous-Hermes-Llama2 model has achieved excellent benchmark results:

- **GPT4All benchmark average**: 70.0
- **BigBench**: 0.3657
- **AGIEval**: 0.372

The model ranks #1 on ARC-c, ARC-e, Hellaswag, and OpenBookQA, and 2nd place on Winogrande.

## Troubleshooting

### Common Issues

1. **Model Download Fails**
   - Check your internet connection
   - Ensure you have at least 6GB free disk space
   - Try downloading again
   - Use alternative download methods (Git LFS or HF CLI)

2. **Model Loading Errors**
   - Ensure you have enough RAM (8GB minimum)
   - Check that the model file is complete
   - Try restarting the application

3. **Slow Responses**
   - Increase `n_threads` in the model configuration
   - Enable GPU acceleration by setting `n_gpu_layers` > 0
   - Close other applications to free up memory

4. **Import Error for llama-cpp-python**
   ```bash
   pip install llama-cpp-python --force-reinstall --upgrade
   ```

### Performance Optimization

- **CPU**: Use more threads by increasing `n_threads`
- **GPU**: Enable GPU acceleration by setting `n_gpu_layers` to a higher number
- **Memory**: Close other applications to free up RAM
- **Context**: Reduce `n_ctx` if you're running out of memory

## API Endpoints

The application provides several REST API endpoints:

- `GET /` - Main web interface
- `GET /api/model/status` - Check model loading status
- `POST /api/model/download` - Download the model
- `GET /api/characters` - Get all available characters
- `POST /api/characters` - Add a new character
- `POST /api/chat` - Send a chat message

## Character Examples

### Example Custom Character
```json
{
  "name": "Sherlock Holmes",
  "description": "A brilliant detective from Victorian London, known for his deductive reasoning and attention to detail.",
  "personality": "Analytical, observant, sometimes arrogant, values logic over emotion, enjoys solving complex puzzles"
}
```

### Example Wikipedia Character
You can import characters like:
- Sherlock Holmes: `https://en.wikipedia.org/wiki/Sherlock_Holmes`
- Gandalf: `https://en.wikipedia.org/wiki/Gandalf`
- Darth Vader: `https://en.wikipedia.org/wiki/Darth_Vader`

## License

This project uses the Nous-Hermes-Llama2-GGML model which is licensed under the Llama 2 license. Please ensure you comply with the model's license terms.

## Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Improving the documentation
- Adding new character presets

## Disclaimer

This application provides uncensored AI responses and should be used responsibly. The AI model may generate content that some users find inappropriate or offensive. Users are responsible for their interactions with the AI.

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Look at the console output for error messages
3. Ensure all dependencies are properly installed
4. Verify you have sufficient system resources

---

**Enjoy your uncensored AI conversations with Nous-Hermes-Llama2!** 🤖✨ 