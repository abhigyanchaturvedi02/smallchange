import { adsOn } from "./ads";

const updated = "25 December 2026";

/** What Small Change keeps, what it doesn't, and, once ads are on, what Google's ads do. */
export function Privacy() {
  return (
    <article className="stack prose">
      <h2>Privacy</h2>
      <p className="quiet">Last updated {updated}.</p>

      <h3>What the games keep</h3>
      <p>There are no accounts. Your best scores and your light or dark setting are saved in your own browser, and they never leave your device. Clearing your browser's site data removes them.</p>
      <p>When you copy your score to play against a friend, your answers travel inside the link itself. Nothing is sent to a server, because there isn't one.</p>

      <h3>Hosting</h3>
      <p>The site is hosted on GitHub Pages. GitHub may log visitors' IP addresses for security, as its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a> explains. The fonts are part of the site, so no font service sees your visit.</p>

      <h3>Adverts</h3>
      {adsOn ? (
        <>
          <p>Small Change shows ads from Google AdSense, which keep the games free.</p>
          <ul>
            <li>Third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this site or other sites.</li>
            <li>Google's use of advertising cookies lets it and its partners serve ads to you based on your visits to this site and other sites on the internet.</li>
            <li>You can opt out of personalised advertising in Google's <a href="https://www.google.com/settings/ads">Ads Settings</a>. You can also opt out of some third-party vendors' cookies for personalised ads at <a href="https://www.aboutads.info/choices/">aboutads.info</a>.</li>
            <li>Visitors in the European Economic Area, the UK and Switzerland are asked for their consent, through Google's consent message, before personalised ads are shown.</li>
          </ul>
          <p>Google explains how it uses information from sites that show its ads in <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites or apps that use our services</a>.</p>
        </>
      ) : (
        <p>There are no adverts and no tracking on Small Change right now. If ads are added, this page will say which company shows them and how to opt out of personalised ads.</p>
      )}

      <h3>Questions</h3>
      <p>Small Change is made by Abhigyan Chaturvedi. You can reach him through his <a href="https://abhigyanchaturvedi.vercel.app">website</a>.</p>
    </article>
  );
}
