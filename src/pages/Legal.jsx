import React from 'react'
import { POLICY_LINKS } from '../legal.js'
import { DeveloperLinks, Footer, Header } from '../ui.jsx'

const CONTACT_LINK = ['#/legal/contact', 'Contact']
const sections = {
  '/legal/privacy': [
    ['Browsing and your bag', 'The site saves your bag and mannequin preference in your browser so they are available when you return. Buyers can browse and contact sellers without an account or on-site payment form. Checkout uses your selected catalogue item IDs to find sellers who list those items.'],
    ['Seller accounts', 'We store your shop name, WhatsApp number, password hash and catalogue selections to operate your seller profile. Buyers with a matching bag can see your shop name and WhatsApp number. Contact website support for help correcting or removing your profile.'],
    ['WhatsApp enquiries', 'If you choose to open WhatsApp from your bag, the link passes your selected products, sizes, quantities and any name, area or note you entered to WhatsApp to prepare a draft. Review the draft and recipient before sending. If you send the message, the recipient can use those details to answer your enquiry and arrange the order.'],
    ['Site delivery and external services', 'The hosting service receives standard connection information, such as your IP address, to serve the site. Google receives connection information when your browser requests its fonts. WhatsApp and any other external sites you open handle information under their own policies.'],
    ['Your information', 'Remove items through the bag or clear this site’s browser data. For help with access, correction or deletion requests about the website, use the developer contact below. For messages or order details you already sent, contact the recipient through the same order chat.']
  ],
  '/legal/cookies': [
    ['Cookies on this storefront', 'Seller sign-in sets a session cookie that lasts up to one day. Signing out clears it from your browser. Buyers can shop without signing in. The storefront does not include advertising or analytics scripts.'],
    ['Shopping bag', 'gavena-fits:bag stores your selected products, sizes and quantities so the bag stays available between visits on the same browser.'],
    ['Mannequin preference', 'gavena-model-mode remembers which model view you selected.'],
    ['Manage browser storage', 'You can clear the bag from the bag drawer. To reset both the bag and your model preference, clear this site’s data in your browser settings and reload the page. You can also block site storage in your browser. External services such as WhatsApp may use their own cookies when you visit them.']
  ],
  '/legal/terms': [
    ['Outfit guides', 'Gavena Fits displays outfit ideas and individual pieces. Mannequin images are styling illustrations. Confirm the actual item, colour, size, condition and availability before placing an order.'],
    ['Order requests', 'Adding an item to the bag saves a selection. Opening or sending the WhatsApp draft starts an enquiry. Confirm the seller, items and total cost in the order chat before paying.'],
    ['Consumer rights', 'Applicable consumer rights continue to apply. See Orders, delivery and returns for information on confirming an order and raising an issue.']
  ],
  '/legal/orders': [
    ['Before paying', 'Ask the seller to confirm the items, sizes, availability, currency, full price including any fees, accepted payment method and expected delivery or pickup time. Keep a copy of the confirmation.'],
    ['Returns and exchanges', 'Ask the seller to share the applicable return, exchange and refund terms before paying. For a missing, incorrect, damaged or faulty item, contact the seller in the original order chat with the order details and a description of the issue. Your statutory rights apply.']
  ]
}

const links = [...POLICY_LINKS, CONTACT_LINK]
export const legalTitle = path => links.find(([href]) => href === '#' + path)?.[1] ?? 'Store policies'

export default function Legal({ path }) {
  const current = links.some(([href]) => href === '#' + path) ? path : '/legal'
  const content = sections[current]
  return <>
    <Header links={[[ '#/', 'Home'], ['#/shop', 'Shop']]} />
    <main className="wrap legal-page">
      <nav className="legal-nav" aria-label="Store policies">
        {[['#/legal', 'Overview'], ...links].map(([href, label]) => <a key={href} href={href} aria-current={href === '#' + current ? 'page' : undefined}>{label}</a>)}
      </nav>
      <h1>{legalTitle(current)}</h1>
      {content?.map(([heading, description]) => <section key={heading}><h2>{heading}</h2><p>{description}</p></section>)}
      {current === '/legal' && <p>Find out how Gavena Fits handles browser data, how WhatsApp ordering works, and how to get in touch.</p>}
      {current === '/legal/privacy' && <p><a href={CONTACT_LINK[0]}>Contact the developer</a></p>}
      {current === '/legal/terms' && <p><a href="#/legal/orders">Orders, delivery and returns</a></p>}
      {current === '/legal/contact' && <>
        <section>
          <h2>Website support</h2>
          <p>Contact Gavena for website issues and privacy requests.</p>
          <div className="legal-contact"><DeveloperLinks /></div>
        </section>
        <section>
          <h2>Order support</h2>
          <p>For questions about an existing order, reply in the WhatsApp conversation where you placed it.</p>
        </section>
      </>}
    </main>
    <Footer />
  </>
}
