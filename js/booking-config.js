/* ============================================================
   BOOKING SETTING: the ONLY line to change when the real booking tool is ready.
   Paste ONE of these between the backticks:

   1) A booking page URL  -> if the tool can be embedded safely, it is shown on the Book page.
        Setmore and Fresha URLs automatically open as a new-tab link instead (Setmore's
        Book step is unreliable inside an iframe, especially on iPhone Safari).
        e.g. https://wrenandlacquertest.setmore.com
   2) "link:" + URL       -> force new-tab links, no embed
        e.g. link:https://www.fresha.com/book-now/wren-and-lacquer-xxxx/all-offer
   3) The tool's embed code / widget script (starts with "<")
        -> the code is placed on the Book page; the first https:// URL found in it is
           used for the plain "Book now" links.
   4) Leave empty ``       -> "Book now" goes to the Contact page (no online booking yet)
   ============================================================ */
window.BOOKING = `https://wrenandlacquertest.setmore.com`;
