import path from 'path';
import type {Response} from 'express';
import { ReactNode } from 'react';
import {createFromReadableStream} from 'react-server-dom-parcel/client.edge';
import {renderToReadableStream} from 'react-server-dom-parcel/server.edge';

const ReactDOMServer: typeof import('react-dom/server') = require(path.resolve(__dirname, '../../dist/lib/react-server-node.js'));

export async function createFlightNode(node: ReactNode): Promise<ReactNode> {
    const flightData = renderToReadableStream(node);
    return createFromReadableStream(flightData);
}

export function renderFizz(res: Response, node: ReactNode) {
    const stream = ReactDOMServer.renderToPipeableStream(node, {
        onShellReady() {
            stream.pipe(res);
        }
    });
}
