# Legacy HTML Security Audit

## Scope

All 38 HTML pages under [public/mine/html-categories/](/workspaces/jay-p/public/mine/html-categories) were scanned individually for Firebase, notification APIs, service workers, external requests, unsafe dynamic execution, and third-party runtime resources.

## Approved removals completed

- Removed Firebase app, messaging, and analytics SDK imports from Spin5 and Spin6.
- Removed Firebase configuration/initialization and messaging token registration.
- Removed notification permission prompts, foreground notification handling, and service-worker notification display.
- Removed the remote `https://i1x.in/fcminsert.php` AJAX request.
- Removed unsafe `eval()` execution.
- Deleted the six Firebase SDK files used exclusively by these integrations.
- Preserved each game's canvas, wheel, timers, navigation, local imagery, and other local interactions.

## Page-by-page results

| Page | Identified integration | Remaining runtime dependencies | Validation |
| --- | --- | --- | --- |
| mine/html-categories/fintech/cbform1/CredbuddhaLandingPage.html | None | https://cdn.tailwindcss.com | No approved integration found |
| mine/html-categories/fintech/cblanidngpage2/index.html | None | https://tejkunitsolutions.com/cblandingpage2/assets/favicon.svg, https://credbuddha.com/privacy_policy, https://credbuddha.com/terms_and_conditions | No approved integration found |
| mine/html-categories/fintech/form-application/Formapplication.html | None | https://lottie.host/7e9af526-7bd0-41b7-b3f3-57a32bca89a0/lb4qOhMklK.lottie | No approved integration found |
| mine/html-categories/fintech/landing3/Document.html | None | https://tejkunitsolutions.com/landing3/assets/favicon.ico | No approved integration found |
| mine/html-categories/fintech/lowcredit/FormLandingPage.html | None | https://fonts.googleapis.com/, https://fonts.gstatic.com/ | No approved integration found |
| mine/html-categories/fintech/pirmalfinance/piramalfinance.html | None | Local-only runtime assets | No approved integration found |
| mine/html-categories/fintech/pirmalfinance5/PirmalFinance.html | None | https://tejkunitsolutions.com/pirmalFinance5/src/piramalfinance-fav-icon.ico | No approved integration found |
| mine/html-categories/follow-ups/cbsuccess/index.html | None | https://lottie.host/81624584-cea2-4e5f-b913-1b664ccd035f/E9hxOnY9ll.json | No approved integration found |
| mine/html-categories/follow-ups/pirmalNew/offerPage.html | None | https://lottie.host/7e9af526-7bd0-41b7-b3f3-57a32bca89a0/lb4qOhMklK.lottie | No approved integration found |
| mine/html-categories/games/SpinWheel3/SpinWheel3.html | None | https://tejkunitsolutions.com/spins/third/ | No approved integration found |
| mine/html-categories/games/five/five.html | None | https://cdn.tailwindcss.com | No approved integration found |
| mine/html-categories/games/grid-box/Grid-Box.html | None | https://lottie.host/dc706484-26c6-4776-ab56-05d7fb052f6c/i1S8WXvbA9.lottie | No approved integration found |
| mine/html-categories/games/grid/GridBox.html | None | Local-only runtime assets | No approved integration found |
| mine/html-categories/games/gridMoney/gridMoney.html | None | Local-only runtime assets | No approved integration found |
| mine/html-categories/games/holi/holi.html | None | https://fonts.googleapis.com/, https://fonts.gstatic.com/, https://unpkg.com/@dotlottie/player-component@2.7.12/dist/dotlottie-player.mjs, https://lottie.host/20ff0388-22b4-4f2c-816a-276310d7449f/xjepoyZjVg.lottie | No approved integration found |
| mine/html-categories/games/lucky-spin/LuckySpinWheel.html | None | https://tejkunitsolutions.com/spins/new_spins/spin/ | No approved integration found |
| mine/html-categories/games/memory-game-shuffle/MemoryGameShuffle.html | None | https://fonts.googleapis.com/, https://fonts.gstatic.com/, https://tejkunitsolutions.com/latest_page/memory_game_shuffle_2/www.google.com | No approved integration found |
| mine/html-categories/games/memory-game/MemoryGame.html | None | https://fonts.googleapis.com/, https://fonts.gstatic.com/, https://tejkunitsolutions.com/latest_page/memory_game1_all_3/www.google.com | No approved integration found |
| mine/html-categories/games/mystery_box/index.html | None | https://fonts.googleapis.com/, https://fonts.gstatic.com/ | No approved integration found |
| mine/html-categories/games/royalityprogram/ScratchCard.html | None | https://tejkunitsolutions.com/royalityprogram8/games.html, https://tejkunitsolutions.com/royalityprogram8/scratch_card/www.google.com | No approved integration found |
| mine/html-categories/games/rummyculture/RummyCulture.html | None | https://tejkunitsolutions.com/rummyculture/assets/rc-sticky-logo.svg, https://tejkunitsolutions.com/rummyculture/terms.html, https://www.rummyculture.com/privacy-policy/ | No approved integration found |
| mine/html-categories/games/rummytime/RummyTime.html | None | https://tejkunitsolutions.com/rummytime/assets/icon.webp, https://fonts.googleapis.com/, https://fonts.gstatic.com/, https://tejkunitsolutions.com/rummytime/terms.html, https://www.rummytime.com/privacy-policy/ | No approved integration found |
| mine/html-categories/games/spin-wheel/Spin_Wheel.html | None | https://fonts.googleapis.com/, https://fonts.gstatic.com/, https://unpkg.com/@dotlottie/player-component@2.7.12/dist/dotlottie-player.mjs, https://lottie.host/20ff0388-22b4-4f2c-816a-276310d7449f/xjepoyZjVg.lottie | No approved integration found |
| mine/html-categories/games/spin-wheel/Spin_Wheel_files/SpinWheel.html | None | https://fonts.googleapis.com/, https://fonts.gstatic.com/, https://lottie.host/7e9af526-7bd0-41b7-b3f3-57a32bca89a0/lb4qOhMklK.lottie, https://lottie.host/dc243103-c734-476e-9533-603ae962363f/bCQc2rf1om.lottie | No approved integration found |
| mine/html-categories/games/spin5/Spin5.html | None | Local-only runtime assets | Removed and statically rechecked |
| mine/html-categories/games/spin6/Spin6.html | None | Local-only runtime assets | Removed and statically rechecked |
| mine/html-categories/games/spins-all/eight/spins.html | None | https://tejkunitsolutions.com/spins/eight/ | No approved integration found |
| mine/html-categories/games/spins-all/first/first.html | None | Local-only runtime assets | No approved integration found |
| mine/html-categories/games/spins-all/sec/Spins.html | None | Local-only runtime assets | No approved integration found |
| mine/html-categories/games/spins-all/six/six.html | None | https://tejkunitsolutions.com/spins/six/ | No approved integration found |
| mine/html-categories/rewards/LowCreditOffers/LowCreditOffers.html | None | https://tejkunitsolutions.com/lowcreditnewoffers/assets/favicon.ico | No approved integration found |
| mine/html-categories/rewards/lowcreditoffer/Landingpage.html | None | https://lottie.host/e1c380d6-15dc-4903-ae87-5962763bf380/WmLERG7Pe7.json | No approved integration found |
| mine/html-categories/rewards/lowcreditrewards2/index.html | None | https://tejkunitsolutions.com/lowcreditrewards2/, https://tejkunitsolutions.com/lowcreditrewards2/cards.html | No approved integration found |
| mine/html-categories/rewards/lowcreditrewards3/index.html | None | https://fonts.googleapis.com, https://fonts.gstatic.com, https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap, https://tejkunitsolutions.com/lowcreditrewards3/, https://tejkunitsolutions.com/lowcreditrewards3/cards.html | No approved integration found |
| mine/html-categories/rewards/offer/index.html | None | https://fonts.googleapis.com/, https://fonts.gstatic.com/, https://tejkunitsolutions.com/offer/www.google.com | No approved integration found |
| mine/html-categories/rewards/royalityprogram/games.html | None | https://tejkunitsolutions.com/royalityprogram8/assets/fav_icon.png, https://tejkunitsolutions.com/royalityprogram8/spin/index.html, https://tejkunitsolutions.com/royalityprogram8/slotmachinenew/index.html, https://tejkunitsolutions.com/royalityprogram8/scratch_card/index.html, https://tejkunitsolutions.com/royalityprogram8/games.html#upi, https://tejkunitsolutions.com/royalityprogram8/games.html#bank | No approved integration found |
| mine/html-categories/rewards/royalityprogram/index.html | None | https://tejkunitsolutions.com/royalityprogram8/assets/fav_icon.png | No approved integration found |
| mine/html-categories/rewards/snglanding/index.html | None | https://tejkunitsolutions.com/snglanding/images/favicon.png, https://tejkunitsolutions.com/snglanding/# | No approved integration found |

## Remaining dependencies

- The remaining external resources are mainly fonts, Tailwind CDN, Lottie assets, and legacy remote images/links. They were not removed because the audit did not identify an approved security removal or a safe local replacement.
- Local CSS, JavaScript, images, and fonts remain the primary dependencies for the experiences.
- No approved Firebase, notification, remote token POST, or `eval()` usage remains in the audited HTML pages.

## Validation

- Static scan found no remaining Firebase, notification permission, push-service, `eval()`, or `$.ajax()` patterns in HTML pages.
- The production Next.js build completed successfully.
- Browser automation and Lighthouse were not installed in this environment, so interactive HTML behavior was not exercised in a headless browser.
