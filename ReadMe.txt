FR Auto Refresh — a simple Chrome extension for Free Republic

WHO MADE THIS AND WHY
I am a long-term member of FreeRepublic.com. One of the things I have always
liked about FR is the old-school article-and-comments format. On a busy thread,
new replies can pour in very quickly. The page does not update by itself. You
have to press F5 (or click Reload) to see the newest comments.

I got tired of doing that by hand, so I wanted a small Chrome add-on that would
reload the page on a timer I could set myself. I used Grok AI (built by xAI) to
write the extension code. I asked for the feature, reviewed what it produced,
and put this package together so other FReepers can use it too.

This is a volunteer project. It is not an official Free Republic product. It is
not sold in the Chrome Web Store unless someone later publishes it there. You
install it yourself from this folder.

WHAT IT DOES
- Reloads the Free Republic tab you turn it on for
- Lets you choose how often it reloads (in seconds)
- Has preset buttons for 10, 15, 30, and 60 seconds
- Shows ON on the toolbar icon when that tab is set to auto-reload
- Stops when you click Disable or close the tab

Suggested interval on a busy thread: 15 to 30 seconds. Do not set it extremely
fast. Reloading every few seconds is hard on Free Republic's servers and is not
needed.

FILES IN THIS PACKAGE
- manifest.json
- background.js
- content.js
- popup.html
- popup.js
- readme.txt (this file)

HOW TO INSTALL IN GOOGLE CHROME (WINDOWS)
These are exact steps.

1. Unzip this file if you received a .zip.
   - Right-click ReloadWebPage.zip
   - Choose "Extract All..."
   - Extract it to a simple folder you will leave alone, for example:
     C:\ReloadWebPage
   - When you are done, that folder should contain the six files listed above.
   - Do not install from inside the .zip. Chrome needs a real folder.

2. Open Google Chrome.

3. In the address bar type exactly:
   chrome://extensions
   and press Enter.

4. In the top-right corner of that page, turn ON "Developer mode".
   The switch must be blue / enabled.

5. Click the "Load unpacked" button near the top left.

6. In the folder window that opens, go to:
   C:\ReloadWebPage
   (or the folder where you extracted the files)

7. Click that folder once so it is selected, then click "Select Folder".
   Select the folder itself, not one file inside it.

8. You should now see "FR Auto Refresh" on the Extensions page.

9. Pin it so it is easy to use:
   - Click the puzzle-piece icon to the right of the Chrome address bar
   - Find "FR Auto Refresh"
   - Click the pin icon next to it

HOW TO USE IT
1. Open Chrome and go to a Free Republic thread.
2. Click the FR Auto Refresh icon in the toolbar.
3. Set the number of seconds, or click 10s / 15s / 30s / 60s.
4. Click Enable.
   The page reloads once right away so the timer can start, then it keeps
   reloading on your schedule.
5. When you are finished, click the icon again and click Disable.
   Closing the tab also turns it off for that tab.

The timer follows the TAB, not one exact post number. If you click a different
FR thread in the same tab, that new thread will keep auto-reloading until you
disable it.

IF CHROME BLOCKS IT OR IT DOES NOT APPEAR
- Confirm Developer mode is still ON at chrome://extensions
- Confirm you selected the folder that contains manifest.json
- If Chrome disables it after a restart, go back to chrome://extensions and
  click "Load unpacked" again
- Chrome may warn that this is not from the Chrome Web Store. That is normal
  for an unpacked extension you installed yourself
- This version only runs on freerepublic.com

HOW TO UPDATE OR REMOVE IT
- Remove: chrome://extensions -> FR Auto Refresh -> Remove
- Update: replace the files in C:\ReloadWebPage, then click the reload arrow
  on the extension card

SHARING
You may share the whole folder or the .zip with other members. Please keep this
readme.txt with it so people know where it came from and how to install it.
Please do not claim this is official FR software. Please do not set a very short
reload time that pounds the site.

PRIVACY
The extension stores only whether a tab is turned on and the number of seconds
you chose. It does not need your Free Republic login. It does not send data to
me, to Grok, or to any third-party server. It only reloads the tab you enabled.

CREDITS
Idea and packaging: a long-term Free Republic member
Code written with assistance from Grok AI (xAI)