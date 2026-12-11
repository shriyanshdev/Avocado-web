# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Busy professionals who make commitments inside conversations — calls, voice
notes, and chats — and founders and freelancers who promise things on client
calls. Their situation: the agreement is made out loud, then buried under the
next meeting. The job: capture those commitments and get a trustworthy, short
review list they can approve, edit, or skip without re-watching the call.

## Product Purpose

Avocado turns spoken agreements into a reviewed plan. A conversation ends, and
the loose ends it created — "send the estimate Thursday", "review it Friday at
11" — surface as suggestions. The user decides what makes it into the plan.
Success is a person ending the day with a small, accurate list of what they
actually agreed to, instead of a head full of half-remembered promises.

## Positioning

The review gate. Avocado is not an automatic note-taker and not another inbox:
it proposes what it heard and nothing enters the plan until the person reviews
it. The mechanism a competitor cannot copy truthfully is the explicit
"suggested → reviewed → kept" step that keeps the plan trustworthy.

## Operating Context

Commitments begin in live calls, voice notes, and text chats. Capture happens
in the Android app; the synced plan is reviewed on desktop and in the web
dashboard. The landing page is the early-access front door: a single email
signup that puts a visitor on the waitlist.

## Capabilities and Constraints

- Early-access waitlist; one email field, server-validated, no account creation.
- Signup posts to `/api/signup`; needs `SIGNUP_SERVICE_URL` before launch.
- Capture on Android; review on desktop/web.
- Suggested items are tasks, meetings, and reminders with a date/time and a
  review state.
- No claims of customers, benchmarks, funding, or pricing exist or may be
  invented.

## Brand Commitments

- Name: Avocado. Voice: plain, calm, specific, a little dry — never hype.
- Tagline in use: "Keep the promises you mean to keep."
- Product surfaces are described honestly as early access / waitlist.

## Evidence on Hand

- Real product copy and the full page narrative in `app/page.tsx`.
- The example conversation and suggested items in the current page are authored
  demonstration data and are labeled synthetic ("Example").
- Product photography/screenshots are being supplied by the client; until then
  any app imagery must be authored demonstration UI, clearly marked as example.

## Product Principles

1. The review gate is the product; show it, never claim it.
2. A commitment is only real once the person confirms it.
3. Calm and specific beats clever; no productivity-theater numbers.
4. The plan belongs to the user, and the page must feel that way.

## Accessibility & Inclusion

Signup and all page content must work with keyboard only, visible focus,
reduced motion, and screen readers. Body text meets WCAG AA contrast.
