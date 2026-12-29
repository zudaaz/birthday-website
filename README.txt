SIHAM'S BIRTHDAY LETTER  /  30 DECEMBER 2026

OPEN THE GIFT

1. On Windows, right-click the ZIP and choose Extract All.
2. Open the extracted birthday-website folder and double-click index.html.
3. Click Open Your Surprise. Use Play music whenever you like.
   Music stays off until you press play. The arrow opens volume, mute
   and a local song picker. A song picked in the browser lasts until reload.

Keep index.html, css, js and assets together. The entire experience works
offline. No installation, account, server or build step is required.

MAKE IT YOURS

Open the extracted folder in VS Code. In js/script.js, edit the birthday
object at the very top. Save and refresh the browser after each change.

* name, nickname, date and sender personalise the greetings and signature.
  The default signature is “Always yours”. You can add your own name.
* intro, introSo, wish, surprise, final and finalSo are short messages.
* letter holds the English and Somali paragraphs. Mark Somali paragraphs
  with lang:'so'. reasons holds the eight small notes.
* hero.src and hero.alt set the framed picture and its accessible description.
  To add a portrait, save it as assets/images/hero.jpg and set hero.src to
  'assets/images/hero.jpg'. The default uses the moonlit sea.
* photos holds six gallery entries. Replace memory-01.jpg to memory-06.jpg
  in assets/images with your own JPEG photos using those same filenames,
  or set each src to the actual file path, including the extension.
  Edit title, caption and alt to match. The thumbnails are square, so
  keep faces near the centre. The full view shows the entire photo.
* The current pictures are decorative stand-ins. They do not depict the
  recipient or actual events. The floral background and envelope are
  separate WebP illustrations. Leave those files in place.
* Replace assets/music/romantic.mp3 with your own authorised MP3, or
  edit music to point to another browser-compatible file. The included
  original instrumental lasts 68 seconds and repeats.
* Use matching quotes around text. Inside single quotes use a curly
  apostrophe as in “I’m”, or escape a straight apostrophe with a backslash.

DESIGN AND ACCESSIBILITY

css/style.css contains the colours in :root and the animation rules near
the end. The page honours the device's reduced-motion setting. Enter or
Space activates buttons. Use the arrow keys or swipe to browse pictures.
Escape closes the photo viewer. Show full letter skips the typing effect.
The three local typefaces have licences in assets/fonts.

OPTIONAL PHONE PREVIEW AND SHARING

For a desktop preview in VS Code, open the extracted folder, install the
Live Server extension and right-click index.html > Open with Live Server.
For a phone on the same trusted Wi-Fi, use the computer's local network
address and the port shown by the server if it accepts LAN connections.

For a web link, use a static host with access controls. Upload the contents
of birthday-website with index.html at the web root. Keep folder names
and capitalisation unchanged. Test the link in a private window before
sharing. Anyone with access can read the messages and download the images.
The envelope is decorative and provides no password protection. The site
does not upload photos or contact third-party services.
