/* Settings you may want to change. Everything else is in site.js. */
window.SITE = {
  phone: '0434 723 591',
  instagram: 'prontobuilding',
  // Links to Instagram posts to show on the page, e.g. 'https://www.instagram.com/p/ABC123/'. Leave empty to show only the Follow button.
  // Picked 13 Dec 2026: the most-liked and most-commented deck posts among the latest public posts.
  instagramPosts: [
    'https://www.instagram.com/p/DWYbBm5kePQ/',
    'https://www.instagram.com/p/DRRuJS5Ef9X/',
    'https://www.instagram.com/p/Df1yQ_xvpDJ/',
    'https://www.instagram.com/p/Dfs11b1xiR0/',
    'https://www.instagram.com/p/Dgw51c-ETff/',
    'https://www.instagram.com/p/DgFMiEeGYbt/'
  ],

  // Price range shown around the calculated price: 5% under to 10% over.
  rangeLow: 0.05,
  rangeHigh: 0.10,

  // Lead emails go through Web3Forms. The key below is tied to the email address you signed up with,
  // so the address itself never appears in this website. To change the address, change it at web3forms.com.
  web3formsKey: '1979d050-1d1d-4179-95e8-0e40407d432a',

  // Leads also go into the quote board through Supabase. This key can only ADD website leads, not read anything.
  supabaseUrl: 'https://vlymntfkpmbmlkgpcpok.supabase.co',
  supabaseKey: 'sb_publishable_Q3g3FKCSno-_Y0GT3aT7Zw_cYukouVR'
};
