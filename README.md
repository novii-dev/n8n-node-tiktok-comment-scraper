# n8n node: TikTok Comment (Replies) Scraper

Scrape comments and replies from any TikTok video by URL. Get comment text, likes, reply counts, timestamps, language and commenter profiles. Export to JSON, CSV or Excel. No login or proxy needed.

This community node runs the [TikTok Comment (Replies) Scraper](https://apify.com/xtdata/tiktok-comment-scraper?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-tiktok-comment-scraper` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-tiktok-comment-scraper` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/xtdata/tiktok-comment-scraper?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **Video URLs or IDs** (required)<br>`urls` | List |  | One per line, e.g. https://www.tiktok.com/@ladygaga/video/7211250685902359850 or 7211250685902359850. |
| **Scrape replies**<br>`shouldScrapeReplies` | Boolean | `false` | If enabled, the actor will also scrape replies for each comment. |
| **Max comments (per post)**<br>`maxItems` | Number | `50` | Maximum number of comments to scrape per post. Note: Scraping thousands of comments may be slow. |
| **Max replies (per comment)**<br>`maxRepliesPerComment` | Number | `10` | Maximum number of replies to scrape for each comment. Used when Scrape replies is on, and ignored when Scrape all (unlimited) is on. Each reply is charged as a result. |
| **Scrape all (unlimited)**<br>`shouldScrapeAll` | Boolean | `false` | If enabled, the actor scrapes every comment of each video, and every reply when Scrape replies is on. It ignores Max comments and Max replies per comment. Viral videos can have a very large number of comments, so set a maximum cost for the run. |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "allow_download_photo": true,
  "author_pin": false,
  "aweme_id": "7482895727757102382",
  "cid": "7482899531160699678",
  "collect_stat": 0,
  "comment_language": "en",
  "comment_post_item_ids": null,
  "content_type": 1,
  "create_time": 1742248340,
  "digg_count": 1143,
  "fold_status": -1,
  "forbid_reply_with_video": false,
  "image_list": null,
  "is_author_digged": false,
  "is_comment_translatable": true,
  "is_high_purchase_intent": false,
  "label_list": null,
  "no_show": false,
  "reply_comment": null,
  "reply_comment_total": 10,
  "reply_id": "0",
  "reply_to_reply_id": "0",
  "seeking_help_model_type": 0,
  "service_id": "0",
  "share_info": {
    "acl": {},
    "desc_tpl": "’s comment",
    "need_confirm": true
  }
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.1.1** (2026-12-31): fix the credential test, which called a non-existent Apify endpoint.
- **0.1.0** (2026-12-02): first release.

## Links

- [Actor on Apify Store](https://apify.com/xtdata/tiktok-comment-scraper?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/xtdata/tiktok-comment-scraper/issues)

## License

[MIT](LICENSE.md)
