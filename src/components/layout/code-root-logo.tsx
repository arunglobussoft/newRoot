import * as React from 'react';
// 1. Import your logo image file
import codeRootLogoImage from './logo_img-1.png'; // <- CHANGE THIS PATH


// We'll use a viewBox size of 500x500 as the internal coordinate system.
const LOGO_VIEWBOX_SIZE = 500;

export const CodeRootLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    
    // Set the internal coordinate system to 500x500. This is crucial for scaling.
    viewBox={`0 0 ${LOGO_VIEWBOX_SIZE} ${LOGO_VIEWBOX_SIZE}`} 
    
    // REMOVE FIXED width/height: 
    // This allows the SVG to expand and take up the space defined by its parent element's CSS.
    // The CSS applied to the parent or the SVG itself (via 'className' in props) 
    // will now dictate the 'full' size.
    
    {...props}
    // Optional: Add a style to ensure it always scales to 100% of its container
    style={{ width: '100%', height: '100%' }}
  >
    <image
      // The variable from the import is correctly accessing the source URL:
      href={codeRootLogoImage.src}
      x="0" 
      y="0" 
      // Set the embedded image size to match the viewBox size
      width={LOGO_VIEWBOX_SIZE} 
      height={LOGO_VIEWBOX_SIZE}
    />
  </svg>
);