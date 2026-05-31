/**
 * Each story is an iframe pointing to /variants/<slug>/index.html.
 * The variants/ folder is served as a static dir (see .storybook/main.js).
 *
 * `theme` switches the widget's host backdrop. The variant page reads
 * ?theme=dark from its URL, sets a dark body bg, and its own luminance
 * detector applies the .widget-dark class to the wrapper.
 */
export const variantFrame = (
  slug,
  { theme = 'light', height = '560px' } = {}
) => {
  const iframe = document.createElement('iframe');
  const params = theme === 'dark' ? '?theme=dark' : '';
  iframe.src = `/variants/${slug}/index.html${params}`;
  iframe.title = `${slug} (${theme})`;
  iframe.style.cssText = `width:100%;height:${height};border:0;display:block;background:${
    theme === 'dark' ? '#0f1115' : '#fff'
  }`;
  return iframe;
};
