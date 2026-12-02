import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value).filter((value: any) => value !== '');
	}
	return result.length ? { [paramName]: result } : {};
}

export function buildActorInput(context: IExecuteFunctions, itemIndex: number): Record<string, any> {
	return {
		// Video URLs or IDs (urls)
		...getFixedCollectionParam(context, 'urls', itemIndex, 'values', 'mapValues'),
		// Scrape replies (shouldScrapeReplies)
		shouldScrapeReplies: context.getNodeParameter('shouldScrapeReplies', itemIndex),
		// Max comments (per post) (maxItems)
		maxItems: context.getNodeParameter('maxItems', itemIndex),
		// Max replies (per comment) (maxRepliesPerComment)
		maxRepliesPerComment: context.getNodeParameter('maxRepliesPerComment', itemIndex),
		// Scrape all (unlimited) (shouldScrapeAll)
		shouldScrapeAll: context.getNodeParameter('shouldScrapeAll', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Video URLs or IDs",
    "name": "urls",
    "description": "One per line, e.g. https://www.tiktok.com/@ladygaga/video/7211250685902359850 or 7211250685902359850.",
    "required": true,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "https://www.tiktok.com/@ladygaga/video/7211250685902359850"
          }
        ]
      }
    ]
  },
  {
    "displayName": "Scrape replies",
    "name": "shouldScrapeReplies",
    "description": "If enabled, the actor will also scrape replies for each comment.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max comments (per post)",
    "name": "maxItems",
    "description": "Maximum number of comments to scrape per post. Note: Scraping thousands of comments may be slow.",
    "required": false,
    "default": 50,
    "type": "number",
    "typeOptions": {}
  },
  {
    "displayName": "Max replies (per comment)",
    "name": "maxRepliesPerComment",
    "description": "Maximum number of replies to scrape for each comment. Used when Scrape replies is on, and ignored when Scrape all (unlimited) is on. Each reply is charged as a result.",
    "required": false,
    "default": 10,
    "type": "number",
    "typeOptions": {
      "minValue": 1
    }
  },
  {
    "displayName": "Scrape all (unlimited)",
    "name": "shouldScrapeAll",
    "description": "If enabled, the actor scrapes every comment of each video, and every reply when Scrape replies is on. It ignores Max comments and Max replies per comment. Viral videos can have a very large number of comments, so set a maximum cost for the run.",
    "required": false,
    "default": false,
    "type": "boolean"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
