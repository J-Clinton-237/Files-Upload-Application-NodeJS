import fs from 'node:fs'
import { deliverLandingPage } from '../Services/landingPage.js'

export function defaultPage(req, res) {
    deliverLandingPage(req, res); // If cookies and sessions are clean
}

