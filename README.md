# Live2D+

A Live2D companion for SillyTavern. Make your character speak along with TTS, show captions, and react to emotions, actions, and taps.

## Features

- **TTS lip-sync:** the model's mouth follows your SillyTavern TTS audio.
- **Captions:** highlight the original TTS text as it plays, with optional Vosk recognition for timing.
- **Emotion and action cues:** analyze the spoken text and play the motions or expressions you assign.
- **Tap interactions:** click or tap the model to play a motion, change an expression, or add a chat message.
- **Dragging:** move the model with touch, mouse, or pen, including on phones and tablets.
- **Appearance:** adjust size, placement, captions, transparency, and visual filters.
- **Settings for each model:** switching models restores their saved configuration.

## Installation

1. Copy `https://github.com/zephyrthepink/live-2d-plus`.
2. Open SillyTavern's **Extensions** menu.
3. Click **Install extension**, paste the URL, and install.
4. Refresh SillyTavern and open **Live2D+** in the extension settings.

## Getting started

1. Turn on **Enable Live2D**.
2. Under **Model**, choose **Default** to try the demo, **URL** to load a model link, or **Library** to select a local model.
3. Set up SillyTavern's **TTS** extension and play a message. Live2D+ uses that audio for lip-sync.
4. Drag the model into place. Use **Rendering** for size and position, and **Pointer & Dragging** for cursor tracking.

For local models, put each complete model folder here:

```text
SillyTavern/data/<user-handle>/assets/live2d/<model-folder>/
```

Keep its `.model.json` or `.model3.json` file and supporting files together. Choose **Library → Refresh Models**, then select it. The Default demo needs internet access.

## Captions and Vosk

Turn on **Captions → Enable captions** and adjust the style and placement.

Use **Show caption preview** to see animated sample text on the model, even with captions disabled. Edit **Preview text** and adjust the caption settings to see changes immediately. Spoken captions take priority, and the preview returns after playback. The preview turns off when you disable Live2D or switch models.

For speech recognition timing:

1. Open **Speech-to-Text (Vosk)**.
2. Turn on **Enable STT timestamps**.
3. Leave **Vosk model URL** empty to use the included English model.
4. Click **Load Vosk model** and wait until it is ready. Load it again after refreshing SillyTavern.

Vosk transcribes TTS audio in your browser. Captions keep the original wording; misheard words get estimated timing. Without Vosk, captions use estimated timing throughout. See [the Vosk model guide](models/README.md) for other languages.

## Emotions and actions

For optional reactions, enable **Dynamic Analysis → Dynamic cue mode** and choose a source:

- **Custom:** enter an OpenAI-compatible URL and optional key, then fetch and select a model. Include `/v1` if your provider requires it.
- **Connection Profile:** use an existing SillyTavern connection profile.
- **SillyTavern built-in classifier:** use its configured classifier for one emotion per message.

Assign motions or expressions under **Emotion mappings**. Map **Neutral** for fallback reactions.

Custom and Connection Profile analysis also support additional emotions and **Action mappings**. **Cue priority** controls which mapping wins. **Reload model after playback** clears lingering expressions and motions.

Preview available cues with **Motion & Expression Test → Play Selected**.

Under **Dynamic Analysis → While analyzing**, enable **Show thinking cue** and select a **Thinking motion**, **Thinking expression**, or both. These play while the configured analysis source processes the TTS text. The motion repeats until analysis finishes, then the temporary cue clears. Speech takes priority if another analysis is running during playback. Thinking cues are saved for each model.

## Chat visibility

Enable **Rendering → Hide chat history** to hide SillyTavern's message history while keeping the message composer visible in its usual position. Click the floating **Show chat history** button to restore the messages. The history also returns when Live2D is disabled.

## Model parameters

Open **Model parameters → Lip-sync mouth parameter**, enable **Override lip-sync parameter**, and choose the parameter that should follow TTS audio. Turn the override off to restore the model's original mouth parameters. The choice is saved for each model and reapplied after reloads.

Under **Manual parameter values**, select a parameter, adjust its value within the model's range, and click **Set value**. These values stay fixed through animations, including lip-sync, and survive model reloads. Click **Release** or **Release all values** to return control to animations. Parameter lists support both Cubism 2 and Cubism 4 models.

## Tap interactions

Enable **Tap Interactions** and assign a motion, expression, or message to **Default tap** or a specific hit area.

**Auto-send interaction** sends the message; **Allow spam click** lets repeated taps restart motions. Dragging does not trigger taps.

## Fixing common problems

- **Model missing:** keep its supporting files together, then refresh the Library or use **Reload Model**.
- **No captions timing from Vosk:** load the recognition model and wait until it is ready.
- **Analysis returns 404:** check the API URL and model name. Custom analysis adds `/chat/completions` to your URL.
- **No emotion animation:** assign a motion or expression to that emotion and enable the corresponding cue source.

## Credits

Author: **ZephyrThePink**. Extension license: [AGPL-3.0](LICENSE). Bundled dependency and asset notices: [Third-party notices](THIRD_PARTY_NOTICES.md).
