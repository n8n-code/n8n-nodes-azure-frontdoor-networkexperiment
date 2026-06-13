import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureFrontdoorNetworkexperiment implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Frontdoor Networkexperiment',
                name: 'N8nDevAzureFrontdoorNetworkexperiment',
                icon: { light: 'file:./azure-frontdoor-networkexperiment.png', dark: 'file:./azure-frontdoor-networkexperiment.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Network Experiment APIs.',
                defaults: { name: 'Azure Frontdoor Networkexperiment' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureFrontdoorNetworkexperimentApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
