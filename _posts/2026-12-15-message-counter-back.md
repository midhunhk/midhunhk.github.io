---
layout: post
title: Message Counter is Back!
description: A note about my popular Android app
category: Dev
comments: true
featured: /public/images/2026/12/15/message-counter-header.png
featured_hero: false
hero_darken: true
summary: An update for my popular Android app called Message Counter.
tags: [app, android, ai]
---
My most downloaded app nearly died because of a Play Store policy change. This is its comeback.
<!-- more -->
Just when I was about to roll out a new feature for my very popular [Android app](https://www.midhunhk.com/learning/2023/09/15/android-message-counter/), Google Play updated its policies to restrict apps that use the READ_SMS permission. Overnight, this app, along with many others, could no longer be published on Google Play.

I couldn't let go of the app, since it was my only app with more than 100,000 downloads. So I quickly made a placeholder app that explained what had happened and pointed users to other places to download the app: GitHub Releases, the Amazon Appstore, the Samsung Galaxy Store and so on.

This did not work out the way I expected. Over roughly seven years, the app's rating sank from about 4.0 to 1.8, and the listing was riddled with negative reviews. It got so bad that I could no longer bring myself to read the reviews on the Play Store. It was so demotivating that I almost gave up on maintaining any of my apps beyond the mandatory SDK and security updates.

Last month, I finally decided to unpublish the app from the Play Store and distribute it through GitHub Releases. (The Amazon Appstore has been discontinued, and I lost the credentials to my Samsung Galaxy Store developer account.)

I had Claude Code analyze the project, streamline it and fix some bugs that had been overlooked. I also asked it to come up with a complete plan for the revival.

## Updated website

![Message Counter website header](/public/images/2026/12/15/message-counter-header.png)

The most important piece was communicating clearly with users. I had started an [updated website](https://www.midhunhk.com/message-counter/) for the app but never finished it. It was a piece of cake for Claude to update the single-page site and pick the right sections to explain things to users.

## From Orthrus to Zaratan

Keeping with the tradition of naming each version of this app after a creature, mostly mythical ones, the codename for version 6 is "Zaratan".

*The zaratan is a colossal mythical sea creature, most famously depicted as a giant turtle, whose shell is so huge that sailors mistake it for an island.*

Here's a bit of trivia: the codenames have been going in alphabetical order since the very first release, and Zaratan finally brings them to the letter Z.

| Version | Codename | Released |
|---|---|---|
| 1.1 | Orthrus | Jan 2013 |
| 1.2 | Pegasus | Jan 2013 |
| 2.0 | Qiqirn | May 2013 |
| 2.1 | Reindeer | Dec 2013 |
| 2.2 | Silversun | Jan 2014 |
| 2.3 | Silvermoon | Jul 2014 |
| 3.0 | Talisman | Dec 2014 |
| 3.2 | Unicorn | May 2017 |
| 3.3 | Valkyrie | Oct 2017 |
| 4.0 | Wyvern | Sep 2018 |
| 4.1 | Xingtian | Mar 2019 |
| 5.x | Yeti | Jul 2024 |
| 6.0 | **Zaratan** | Dec 2026 |

## 13 years in numbers

- **January 2013:** the first release, version 1.1 "Orthrus"
- **749 commits** up to the 6.0 release
- **100,000+ downloads** on Google Play
- **13 codenames** across 6 major versions

## What Claude Code did

The app had not seen a real feature update since 2019, and the Android framework had moved on a lot since then. Claude Code did much of the heavy lifting to bring it up to date:

- Replaced the long-deprecated Anko library with Kotlin coroutines
- Moved to view binding and the Room database
- Upgraded to Android Gradle Plugin 9 and targeted Android 17 (API 37), while still supporting Android 7.0 and later
- Moved background counting to WorkManager, so it no longer needs a boot receiver
- Found and fixed the crashes and the cycle date bugs listed below
- Added unit tests for cycle dates, message counting and settings

## What's new
- The counter, cycles and limits, the limit notification and the home screen widget all work again
- Counts only messages that were actually sent, not drafts or failed ones; a 2-part message counts as 2
- Background counting uses WorkManager and keeps working after a restart
- Asks only for SMS access; contacts permission is requested only when you open Top Senders
- The limit notification is shown once, when you reach the limit
- Works on Android 15 and later
- Fixed a crash on Android 12+ and a crash in the ignore list
- Fixed cycles that start on the 29th, 30th or 31st: in shorter months they start on the last day of the month, and no days are left out of the previous cycle's count
- No ads, no analytics and no internet access. Firebase, Play donations and the unfinished SMS backup feature have been removed

## Over to you

Message Counter is alive again, and I'd love to hear from you. Let me know in the comments below:

- **What feature would you like to see next** in Message Counter?
- **What should the next codename be?** Zaratan used up the last letter of the alphabet, so the next version needs a new idea. Should the names start over at A, or switch to a new theme altogether? Suggest your favorite creature.

## Related Links
- [Source code on GitHub](https://github.com/midhunhk/message-counter)
- [Releases](https://github.com/midhunhk/message-counter/releases)
