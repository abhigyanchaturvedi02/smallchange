/**
 * Google AdSense settings. Leave both empty until AdSense gives them to you.
 *
 * With `adClient` empty, no ad code loads and the site looks exactly as it does now.
 * Once you set it, every page gets Google's AdSense tag (needed for the site review),
 * the footer stops saying "no adverts", and the privacy page explains the ads.
 * Ad boxes appear only where a slot ID below is also set.
 */
export const adClient: string = "ca-pub-1842409043275755"; // like "ca-pub-1234567890123456"

/** Slot IDs from AdSense, Ads, By ad unit. A slot left empty shows nothing. */
export const adSlots = {
  /** Under the list of games on the home page. */
  home: "",
  /** Under each game, well away from anything you press while playing. */
  game: "",
};

export const adsOn = adClient !== "";
