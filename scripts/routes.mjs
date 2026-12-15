import {guideDocuments} from "../src/guide-sections.mjs";

export const routes = [...guideDocuments.map(document => document.path), "/search/"];
