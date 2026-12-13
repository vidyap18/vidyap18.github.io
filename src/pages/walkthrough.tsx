import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

// A single two-minute product walkthrough, shared by direct link. Not in the navbar.
// The video is served from this site (static/video), so it plays without signing in. It is the
// company's public "Adding Notes Inline" video (Wistia rfbmiks1bb) with zoom-ins added; the
// narration is unchanged.
const video = {
  title: 'Add a new step to a data workflow, right where you need it',
  length: '1:43',
};

export default function Walkthrough(): ReactNode {
  return (
    <Layout title="Product walkthrough" description="A two-minute walkthrough of one task in a supply chain planning platform.">
      <main className="pg" style={{maxWidth: 960}}>
        <span className="pg-eyebrow">Product walkthrough · {video.length}</span>
        <h1 className="pg-title">{video.title}</h1>
        <p className="pg-lede">
          You’ll learn how to add a step straight from an existing one in a supply chain planning platform, so the new
          step lands beside its source and comes already connected.
        </p>

        <div className="pg-embed" style={{marginTop: '1.6rem'}}>
          <video
            src="/video/add-a-connected-step.mp4"
            poster="/video/add-a-connected-step.jpg"
            controls
            preload="metadata"
            playsInline
            aria-label={video.title}
            style={{display: 'block', width: '100%', height: '100%'}}
          />
        </div>

        <p className="pg-role" style={{marginTop: '1rem'}}>The voice-over in this video is AI-generated.</p>
        <p style={{marginTop: '1.6rem'}}>
          <Link className="pg-link" to="/videos">See more videos and podcasts</Link>
        </p>
      </main>
    </Layout>
  );
}
