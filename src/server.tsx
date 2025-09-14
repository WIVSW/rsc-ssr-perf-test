import express from 'express';
import { ReactNode } from 'react';
import {renderRSC, renderHTML} from '@parcel/rsc/node';
import Stress from './components/stress';
import { createFlightNode, renderFizz } from './utils/render';

const app = express();

const stressNode = <Stress count={10_000} />
let stressFlightNode: ReactNode;


app.get('/ssr/regular', (_, res) => {
    res.setHeader('Content-Type', 'text/html');
    renderFizz(res, stressNode);
});

app.get('/ssr/rsc', async (_, res) => {
    res.setHeader('Content-Type', 'text/html');
    (await renderHTML(stressNode)).pipe(res);
});

app.get('/only/fizz', (_, res) => {
    res.setHeader('Content-Type', 'text/html');
    renderFizz(res, stressFlightNode);
});

app.get('/only/flight', (_, res) => {
    renderRSC(stressNode).pipe(res);
});


createFlightNode(stressNode)
    .then((node) => {
        stressFlightNode = node;

        app.listen(3000, () => {
            console.log(`Server listening on port http://localhost:3000/`);
        });
    })

