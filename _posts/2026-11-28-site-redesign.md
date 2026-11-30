---
layout: post
title: A Fresh Coat of Paint for midhunhk
description: Redesigning this blog after a long break, upgrading to Bulma 1 and a few lessons learned along the way.
category: Dev
comments: true
featured: /public/images/site/bg/mesh_02.jpg
featured_thumb: /public/images/2026/11/10/home_after.jpg
featured_alt_text: The redesigned home page of midhunhk
featured_hero: true
hero_darken: true
summary: It has been a while! The blog finally gets the redesign I kept putting off, along with an upgrade to Bulma v1 and a few lessons learned along the way.
tags: [web, development, design, bulma]
---
It has been almost two years since my [last post](https://www.midhunhk.com/dev/2025/01/08/git-checkout-file/). Every time I thought of writing something new, I would look at the site and think "the design needs an update first". And then I would do neither.

So this time I did the redesign first, and the redesign is the post.
<!-- more -->

Back in 2021, when I [bought a domain name](https://www.midhunhk.com/project/2021/04/22/two-projects/) for this site, I moved it from the Poole theme to Bulma in a single 8 hour sitting. Five years and a few minor iterations later, it was still the same Bulma 0.9 setup and it was starting to show its age.

## What Changed
The blue `#1371DD`, the lime `#ccff00` (of course), the Space Grotesk and Noto Serif fonts and all the images stay. Pretty much everything else around them was rebuilt.

The home page got a new hero with a blue gradient, a slowly morphing lime frame around the photo, a few floating stat cards and a lime band that scrolls through the tech stack.

![The home page before the redesign](/public/images/2026/11/10/home_before.jpg)
*Before*

![The home page after the redesign](/public/images/2026/11/10/home_after.jpg)
*After*

The blog page used to be a plain list, with the shorter posts shown in full. Now the latest post gets a large card and the rest sit in a grid with an image, date, reading time and a short excerpt. The posts themselves show the reading time in the header and have links to the previous and next post at the end.

![The blog page before the redesign](/public/images/2026/11/10/blog_before.jpg)
*Before*

![The blog page after the redesign](/public/images/2026/11/10/blog_after.jpg)
*After*

## Bulma 1
Since the theme was being redone anyway, it was a good time to finally move to [Bulma 1](https://bulma.io/). It uses the newer Sass module system, so all the `@import`s had to become `@use`, and the brand colors are now passed in with a `with` block.

Bulma 1 also comes with a dark theme that switches on automatically if your system prefers dark mode. A nice feature, but a lot of my older posts have colors that would look odd on a dark background, so the site stays light. The trick is to skip Bulma's `themes` module and only register the light theme.

```scss
@use "bulma/sass/utilities/initial-variables" as iv;
@use "bulma/sass/themes/light";
@use "bulma/sass/themes/setup";

#{iv.$variables-host} {
  @include light.light-theme;
  @include setup.setup-theme;
}
```

The other surprise was the size. The full Bulma 1 build came out at 568 KB, more than double the old 262 KB. Including only the modules this site actually uses (columns, buttons, tags, content and a few helpers) brought it down to 199 KB, which is smaller than before the upgrade.

## Lessons Learned

### The hover that snapped back
The cards on the home page fade in as you scroll and lift with a shadow on hover. Except the shadow would snap back instead of easing out when the mouse moved away.

Turns out the scroll reveal effect had its own `transition`, which quietly replaced the one on the cards. Switching the reveal to a CSS animation fixed it.

```css
.js .reveal:not(.is-visible) { opacity: 0; }
.js .reveal.is-visible {
    animation: mh-reveal .8s ease var(--d, 0s) backwards;
}
```

### Browsers hold on to old CSS
After deploying, the browser kept serving the old cached stylesheet. An issue that I had encountered almost 20 years ago and still the same fix, add the version to the URL.

{% raw %}
```html
<link rel="stylesheet" href="/assets/css/app.css?v={{ site.version }}">
```
{% endraw %}

### Commit before you merge
Somewhere along the way, I ran a `git merge` without realizing there were uncommitted changes. Thankfully nothing was lost (maybe I should re-read my own [last post](https://www.midhunhk.com/dev/2025/01/08/git-checkout-file/) on Git). Once that was sorted, the CI build started failing, as the `jekyll/builder` Docker image was no longer installing the gems. So that got switched to `ruby/setup-ruby` as well.

## Working with an AI Coding Agent
It was earlier this year that I delved into Agentic programming and started making use of Google Antigravity to research, plan and guide for creating new web apps. Soon I was working with Claude Code to "resurrect" some of my old apps (some that had last major work done 6 to 10 years ago).

Although I had handcoded the previous version of my website and blog, it was very ordinary and I hadn't made use of the full potential of modern web technologies, which I was not aware of. The AI Coding agent is very adept at analyzing and suggesting what changes can be done and I need to guide it in the correct direction I envision for the website. There is a huge amount of time saving and avoidance of constant context switching.

It is not perfect either. The hover issue above was something I had to spot myself.

The `lib-aeapps` project had its last major release in 2021 and been in a Beta form since 2024 and always in a never ending loop of getting completed. Within a span of weeks, I could release two major versions and a plan for the biggest API breaking rewrite that is planned for end of this year.

## What's Next?
 - The big API breaking rewrite of [lib-aeapps](https://github.com/midhunhk/lib-aeapps)
 - Part 2 of [UX in Movies](https://www.midhunhk.com/learning/2024/01/01/ux-in-movies-part-1/), which is still to come
 - A Year in Review in December, covering both 2025 and 2026

Hopefully the next post won't take two years. If you notice anything broken with the new design, let me know in the comments or [drop me a note](https://www.midhunhk.com/#contact).
