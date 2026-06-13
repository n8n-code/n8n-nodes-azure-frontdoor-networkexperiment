import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureFrontdoorNetworkexperimentApi implements ICredentialType {
        name = 'N8nDevAzureFrontdoorNetworkexperimentApi';

        displayName = 'Azure Frontdoor Networkexperiment API';

        icon: Icon = { light: 'file:../nodes/AzureFrontdoorNetworkexperiment/azure-frontdoor-networkexperiment.png', dark: 'file:../nodes/AzureFrontdoorNetworkexperiment/azure-frontdoor-networkexperiment.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Frontdoor Networkexperiment API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
