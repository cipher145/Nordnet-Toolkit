# Nordnet Toolkit

Nordnet Toolkit is a Chromium-based browser extension for the Nordnet platform that reduces visual noise and removes attention-capturing UI elements.
Users can enable a grayscale mode and selectively hide Nordnet Social content, percentage changes, and order depth panels that may distract from long-term financial decision-making.

## Before and After

| Before | After |
|---------|--------|
| ![Before](images/before.png) | ![After](images/after.png) |

## Features

All features can be enabled or disabled independently from the extension popup menu.

- Grayscale mode
- Hide Nordnet Social
- Hide percentage values
- Hide order depth panel

## Localization

The extension currently supports the Finnish language version of Nordnet.

Most Nordnet-specific UI strings are defined in the UI_TEXT object in content.js.

Contributions for additional Nordnet language versions are welcome:
Swedish (sv)
Norwegian (no)
Danish (da).

## Privacy

This extension:

- Does not collect user data
- Does not transmit any information over the internet
- Does not use analytics
- Does not use tracking or telemetry
- Currently runs only on nordnet.fi

## Compatibility

The extention has been primarily tested with Brave. It is intended for Chromium-based browsers, including:

- Brave
- Google Chrome
- Microsoft Edge
- Vivaldi
- Opera

## Installation

1. Download the latest ZIP package from the Releases page.
2. Extract the package to a local folder.
3. Open the extensions page of your browser.
4. Enable Developer Mode.
5. Click Load unpacked.
6. Select the extracted extension folder.

### Browser-specific extension pages

- Brave: `brave://extensions`
- Google Chrome: `chrome://extensions`
- Microsoft Edge: `edge://extensions`
- Vivaldi: `chrome://extensions`
- Opera: `chrome://extensions`

## Using the Extension
Click the Nordnet Toolkit icon in the browser toolbar to open the control panel. 
Each feature can be enabled or disabled independently.

## Disclaimer 
Nordnet Toolkit is an independent open-source project and is not affiliated with, endorsed by, sponsored by, or associated with Nordnet in any way. 
"Nordnet" is a trademark of its respective owner. This extension only modifies the visual presentation of Nordnet pages within the user's own browser and does not interact with Nordnet services, servers, or APIs. 

Use at your own risk. 

## Limitations

The extension relies on Nordnet's current UI structure. 
Future changes to the Nordnet platform may affect some filtering features until a compatibility update is released.

## Technical Notes

Includes filtering features that rely on DOM text matching rather than stable component identifiers.
Certain filters use broad DOM queries to maintain compatibility with dynamic Nordnet content.

## Changelog

### v1.0.0

Initial public release.

Features included in the initial release:
Grayscale mode
Nordnet Social hiding
Percentage value hiding
Order depth panel hiding
Independent on/off toggles for all features

## Development Notes

Generative AI tools were used to assist with code generation, refactoring, documentation, and testing. 
The final design decisions, source code review, validation, and release process were performed solely by the project author.

## License 
MIT License. See the LICENSE file for details.
