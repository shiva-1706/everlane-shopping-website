# Everlane Market — Shopping Website

A responsive, frontend-only shopping website demo built with **HTML, CSS and JavaScript**. It uses a forest-green, cream and soft-lime visual theme with an editorial-style storefront layout.

## Live demo

After deploying with GitHub Pages, add your website URL here:

`[https://YOUR-GITHUB-USERNAME.github.io/everlane-market/](https://shiva-1706.github.io/everlane-shopping-website/)`

## Features

- Responsive shopping homepage for desktop and mobile
- Hero section, category tiles, editorial section and footer
- Product listing with category filters
- Product search
- Sort products by price (low to high / high to low)
- Add products to the shopping bag
- Shopping bag drawer with item quantities, removal and subtotal
- Wishlist toggle
- Demo checkout notification
- Newsletter form demo
- Mobile navigation

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- Product and banner images loaded from Unsplash

## Project structure

```text
everlane-market/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run the website on your computer

1. Download or clone this repository.
2. Open the `everlane-market` folder in Visual Studio Code.
3. Open `index.html` in a browser, or install the **Live Server** extension in VS Code.
4. If using Live Server, right-click `index.html` and choose **Open with Live Server**.

## Deploy with GitHub Pages

1. Sign in to [GitHub](https://github.com/).
2. Click the **+** button in the top-right corner and choose **New repository**.
3. Enter `everlane-market` as the repository name.
4. Choose **Public**, then click **Create repository**.
5. On the new repository page, choose **Add file → Upload files**.
6. Upload `index.html`, `style.css`, `script.js` and `README.md` from this project folder. Upload the files themselves to the repository's top level (root), not inside another nested folder.
7. Add a commit message such as `Add Everlane Market website` and click **Commit changes**.
8. Open the repository's **Settings** tab.
9. In the left sidebar, open **Pages** (under **Code and automation**).
10. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
11. Set the branch to **main** and the folder to **/(root)**, then click **Save**.
12. Wait a few minutes and refresh the Pages settings page. GitHub will show the published website link there.
13. Open the published link. It should look like `https://YOUR-GITHUB-USERNAME.github.io/everlane-market/`.

If you update the website later, upload or edit the changed files and commit the changes. GitHub Pages will publish the update automatically after its deployment finishes.

## Important limitations

This is currently a **frontend demo**, not a complete online store. The cart and wishlist work in the current browser session, but they are not connected to a database. Account sign-in, real order creation, payment processing, inventory management and newsletter subscriptions are not implemented. The checkout button only displays a demo message. Do not collect real customer or payment information on this demo site.

## Customization

- Edit page content and sections in `index.html`.
- Change colors, layout, typography and responsive styles in `style.css`.
- Edit the sample products, prices and shopping interactions in `script.js`.

## Credits

- Fonts: Google Fonts (DM Sans and Playfair Display)
- Images: Unsplash image URLs

---

Made as a frontend shopping website project.
