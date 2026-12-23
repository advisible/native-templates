# Advisible Native Templates

This repository contains templates for Advisible native ad integrations. The code is used directly on our [demo site](https://demo.advisible.com), where you can preview the templates.

The purpose is to be able to pick a template that most closely matches the layout and look you want to achieve, and use it to get started quickly on your own website. For guidance on customizing the templates, see our [tutorials](https://docs.advisible.com/tutorials/overview), which cover the most common use cases.

## Structure
The source code in this repository is organized into two levels:

```
native-templates
│
└───teaser-group
│   │   layout.css
│   │   setup.js
│   │
│   └───advertiser-in-marking
│   │   │   style.css
│   │   │   template.html
│   │
│   │   ...
│
│   ...
```

The first level represents different pages on the demo site. Each page contains two files that together control the outer _ad containers_:
* `layout.css` - how creatives are positioned in the page.
* `setup.js` - configures how ad containers are rendered and loads HTML templates.

The second level contains different creative variants, all of which use the same outer ad container style and layout. Each variant contains two files that control the inner _creatives_:
* `style.css` - colors, fonts, borders, etc.
* `template.html` - structure of the elements in the creative.

Below is an overview of the elements and conventions used across the templates in the two levels.

> **Note:** These templates follow our recommended pattern, which uses a separate JavaScript file, **main.js**, as the entry point to bootstrap the integration. See our [publisher integration documentation](https://docs.advisible.com/publisher-integration/overview) for examples of how to set this up.

## Ad containers
The following predefined elements are available. They are intended to handle specific scenarios:

| Selector | Description | Recommendation |
| --- | --- | --- |
| `.adk-container-margin` | Class applied to the outermost element of the container when an ad is rendered. | Add margin to create sufficient space between the ad and adjacent content. |

The following elements are identified by an [HTML data attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/data-*). You can target these attributes using [CSS attribute selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Attribute_selectors).

| Attribute | Description | Recommendation |
| --- | --- | --- |
| `data-adk-group` | Wrapper for ad containers when rendered in a group. | Grid layout. |
| `data-adk-container` | The outermost element of the ad container. | No specific styling, but can be used to target specific containers by name in conjunction with the `adk-container-margin` class and `data-adk-group` attribute. |

## Creatives
We use the same class names across all of our templates where applicable, but feel free to change them as needed for your site.

If your website has a clean structure and stable class names, you may be able to reuse its existing styles by adding the appropriate class names to elements in the HTML template. Whether to do so is a matter of preference: use shared styling to reduce duplication, or style ads separately to keep them independent.

Below is a description of the elements used in our templates for teasers and articles respectively.

> **Note:** The styling in our templates may need to be adjusted to work on your specific site. Existing styles, commonly those applied to element selectors, may need to be overwritten. Conversely, template styling can be removed if it duplicates or overwrites preferred existing styling.

### Teasers
The following classes are used in teaser templates in the `/teaser-group`, `/teaser-widget`, and `/teaser-horizontal` catalogs.

| Selector | Description | Recommendation |
| --- | --- | --- |
| `.native-teaser` | Outer container of the teaser. | Base typography and text color. Remove link color and text decoration if needed. |
| `.native-teaser__marking` | Ad disclaimer element, displayed at the very top of the creative. | Match other ad markings if present. |
| `.native-teaser__asset` | Container for the media content. | Maintain the asset aspect ratio and prevent content shift/overflow. Target images with the `img` type selector and videos with the `[data-adk-video]` attribute selector. |
| `.native-teaser__text` | Wrapper for the text content. | Optional padding. |
| `.native-teaser__headline` | Teaser headline. | Bold and larger than the lead. |
| `.native-teaser__lead` | Teaser lead. | Thinner and smaller than the headline. |
| `.native-teaser__advertiser` | Advertiser name. | Accent color and stronger font weight. |

### Articles
The following classes are used in article templates in the `/scroll-article` and `/landing-page` catalogs.

| Selector | Description | Recommendation |
| --- | --- | --- |
| `.native-article` | Outer container of the article. | Base typography and text color. |
| `.native-article__marking` | Ad disclaimer element, displayed at the very top of the creative. | Match other ad markings if present. Keep visible below the site header as the user scrolls through the article. |
| `.native-article__asset` | Figure wrapper for the main media content and caption. | Maintain the asset aspect ratio and prevent content shift/overflow. Target images with the `img` type selector and videos with the `[data-adk-video]` attribute selector. Style the `figcaption` with smaller, muted text. |
| `.native-article__headline` | Article headline. | Bold and larger than the lead. |
| `.native-article__text` | Wrapper for the text content. | Optional padding. |
| `.native-article__lead` | Article lead. | Smaller than the headline, but larger and/or bolder than the body text. |
| `.native-article__advertiser` | Advertiser name. | Accent color and stronger font weight. |
| `.native-article__body` | Wrapper for the body content. | Optional padding. Use in descendant selectors to target body elements. |

#### Body elements
Unlike teasers, articles include a body that requires styling for some predefined elements and classes. The following elements are used by the article body editor in Advisible Console.

| Selector | Description | Recommendation |
| --- | --- | --- |
| `figure` | Image with caption. | No margins. |
| `figcaption` | The caption of a `figure`. | Smaller font, muted color. |
| `h2` | Section heading. | Larger font, bold. |
| `h6` | Smallprint, e.g., disclaimers. | Smaller font, muted color and/or italic. |
| `iframe` | Embedded content. | Iframes can be tricky since they are not naturally responsive. See article style.css files in this repo for examples. |
| `p` | Paragraph. | Comfortable line height. |
| `img` | Image. | Constrain to the available width and preserve the aspect ratio. |
| `a` | Clickout link. | Accent color, match text decoration with existing link style. |
| `table` | Tabular data. | Set border and border color. |
| `td` | Table data cell. | Padding. |
| `caption` | The caption of a `table`. | Smaller, muted text. |
| `ol` | Ordered list. | Restore the list style if removed by existing styling. |
| `ul` | Unordered list. | Restore the list style if removed by existing styling. |
| `li` | List item. | Restore the list marker and its position if removed by existing styling. |
| `.adk-box` | Highlighted content, commonly used for fact boxes. | Padding, accentuated background color. |

### Dark mode
All colors are defined using variables, and each stylesheet contains a media query for dark mode. This query applies when users enable dark mode on their devices.

> **Note:** Delete the dark mode media query if the site does not support dark mode. Otherwise, the ads will look funny.