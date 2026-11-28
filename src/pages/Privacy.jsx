import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <main className="prose-page">
      <Link className="back-link" to="/portfolio/">← Back to portfolio</Link>
      <h1>Privacy Policy</h1>
      <p className="prose-page__date"><strong>Last updated:</strong> May 29, 2025</p>

      <p>Sol Strix Studio built this app as a free game. This service is provided by Sol Strix Studio at no cost and is intended for use as is.</p>
      <p>This page is used to inform visitors regarding our policies with the collection, use, and disclosure of Personal Information if anyone decides to use our Service.</p>

      <h2>Information Collection and Use</h2>
      <p>We do not collect, use, or share any personally identifiable information from users of this app. The app does not require you to provide any personal data such as your name, email address, phone number, or location.</p>

      <h2>Third-Party Services</h2>
      <p>The app may use third-party services (such as Google Play Services) that may collect information used to identify you.</p>
      <ul>
        <li>
          <a href="https://www.google.com/policies/privacy/" target="_blank" rel="noopener noreferrer">Google Play Services</a>
        </li>
      </ul>

      <h2>Log Data</h2>
      <p>In case of an error in the app, we may collect data and information (through third-party products) on your phone called Log Data. This may include information such as your device name, operating system version, app configuration, and the time and date of the error.</p>

      <h2>Cookies</h2>
      <p>This app does not use cookies explicitly.</p>

      <h2>Security</h2>
      <p>We value your trust in using our app, and while we do not collect personal information, we strive to use commercially acceptable means to protect your data.</p>

      <h2>Links to Other Sites</h2>
      <p>This app may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us, and we strongly advise you to review their Privacy Policies.</p>

      <h2>Children's Privacy</h2>
      <p>This app does not knowingly collect personally identifiable information from children. If you are a parent or guardian and you are aware that your child has provided personal information, please contact us so we can take necessary actions.</p>

      <h2>Changes to This Privacy Policy</h2>
      <p>We may update our Privacy Policy from time to time. Any changes will be posted on this page with a new effective date.</p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions or suggestions about this Privacy Policy, do not hesitate to contact us at:<br />
        <strong>Email:</strong> solstrixstudio@example.com
      </p>
    </main>
  );
}
