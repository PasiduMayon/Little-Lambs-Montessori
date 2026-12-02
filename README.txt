LITTLE LAMBS MONTESSORI – STATIC WEBSITE
=========================================
Open index.html in a browser to see the site. No installation needed.

FOLDERS
  index.html          the whole website (one page)
  css/style.css       colours and layout (colour variables are at the top)
  js/main.js          menu, gallery filter, photo viewer, WhatsApp form
  assets/images/      all school photos (+ og-preview.jpg for link previews)
  assets/logo/        logo files (coloured, black, small)
  assets/icons/       favicon and app icons made from the logo
  favicon.ico         browser tab icon
  robots.txt, sitemap.xml, site.webmanifest   SEO / install files

HOW TO EDIT (open the files in VS Code / Notepad++ and press Ctrl+F)
  Search for "EDIT-"  – every editable place has a comment with that word:
    EDIT-WHATSAPP   WhatsApp number (format 94719043374: country code, no + or 0)
    EDIT-PHONE      call buttons and numbers shown on the page
    EDIT-FACEBOOK   Facebook link
    EDIT-INSTAGRAM  Instagram link
    EDIT-DOMAIN     your real website address (index.html head, robots.txt, sitemap.xml)
    EDIT-AGES       age range
    EDIT-ADDRESS    optional address / opening hours block (currently hidden)
    EDIT-EMAIL      optional email button (currently hidden)
    EDIT-CREDIT     "Created by MAYON" footer credit
    EDIT-COLOURS    colour theme (top of css/style.css)

ADD A GALLERY PHOTO
  1. Put the .jpg in assets/images/
  2. In index.html find the GALLERY comment, copy one <a class="g-item"> block,
     and change the file name, width/height and alt text.

PUBLISH
  Upload the whole folder to any static hosting (Netlify, GitHub Pages,
  Cloudflare Pages, cPanel hosting). Then replace https://www.YOUR-DOMAIN.com
  with your real address so Google and the link preview work correctly.
  After publishing, test the link preview at https://developers.facebook.com/tools/debug/
