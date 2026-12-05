CAFE 3D WEBSITE

WHAT IS INCLUDED

index.html
The structure and written content of the website.

css/style.css
The colours, typography, layout and mobile responsive styling.

js/menu-data.js
The café menu, stored as JavaScript arrays and objects.

js/script.js
The menu search, category filters, Show More button and mobile navigation.

assets
The CAFE 3D logo and the photographs supplied for the project. The latest storefront photo has been straightened and added to the homepage. The latest signage collage has been added to the gallery.

HOW TO OPEN THE WEBSITE IN VS CODE

1. Extract the ZIP folder to a place you can find easily, such as Desktop.
2. Open Visual Studio Code.
3. Select File, then Open Folder.
4. Choose the extracted CAFE_3D_Website folder.
5. Open index.html.
6. If you have the Live Server extension, right click index.html and select Open with Live Server.
7. If you do not have Live Server, install the extension named Live Server by Ritwick Dey from the VS Code Extensions panel.

You can also open index.html directly in Chrome, but Live Server is more convenient while editing because it refreshes the page when you save changes.

HOW TO UPDATE THE MENU

1. Open js/menu-data.js.
2. Find the category you want to change.
3. Each dish is written as an object with a name and price.
4. Change the name or price inside the quotation marks.
5. To add a new dish, copy one item object, paste it below another item in the same category, and change its name and price.
6. Keep commas between item objects. Do not put a comma after the last item in a category.
7. Save the file and refresh the browser.

MENU TRANSCRIPTION NOTES

The menu was typed from the supplied CAFE 3D menu photographs. The combined food and beverage menu was used as the main reference. A separate older beverage menu photograph shows some different prices, so the prices on the website should be checked with the café before public launch.

Some printed names and lines are difficult to read. In particular, please verify the spelling of Café 3D Kukkayee and Mango Mint Margherita, the unclear duplicate appetizer lines, the item named Supreme in Appetizers, and the Garlic Bread price under Maggie and Pasta. These uncertain entries are marked verify: true in the data and are hidden from the customer-facing menu until they are checked. Search for verify: true in js/menu-data.js if you need to review them.

The menu displays prices as supplied in the photograph. Noodles and rice show Half / Full prices. The website is a visual menu and enquiry site. It does not take online orders or payments.

BEFORE PUBLISHING

1. Confirm all menu names and prices with the café.
2. Confirm the phone number, address and Instagram handle.
3. Confirm whether the birthday enquiry wording and contact link are suitable.
4. Get the café's approval before making the website public.

PUBLISHING WITH GITHUB PAGES

1. Create a new public GitHub repository.
2. Upload all files and folders from this project. Keep the folder structure the same.
3. Open the repository Settings.
4. Open Pages.
5. Under Build and deployment, select Deploy from a branch.
6. Choose the main branch and the root folder, then Save.
7. Wait for GitHub Pages to publish and open the website link shown in the Pages settings.

Do not upload only index.html. The css, js and assets folders are needed for the website to work.
\nPHOTO UPDATE\n\nThe tilted night-time storefront photograph has been straightened and is used in the homepage hero. The newer signage collage is included in the gallery. The gallery no longer repeats the café interior photograph. The balloon-decorated storefront photo remains in the birthday section because it is relevant to celebrations.\n

LOCATIONS FEATURE
The Locations section contains listed CAFE 3D outlets around Panvel. The Find nearest button requests permission to use the visitor's current location and then opens a Google Maps search around that location. If the visitor declines, they can use the individual branch direction links.

GITHUB PAGES
Upload the contents of this folder to the root of your GitHub repository. Make sure index.html is visible directly on the repository's main Code page, alongside the css, js and assets folders. Do not upload the whole CAFE_3D_Website folder as a nested directory.

Before public use, confirm the other outlet addresses and contact numbers with the business.
