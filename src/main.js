import { createApp } from "vue";
import { createPinia } from "pinia";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";

import App from "./App.vue";
import router from './router';
import smoothscroll from 'smoothscroll-polyfill';


import { Amplify } from 'aws-amplify';
// Amplify generates this file during deployment.
const configs = import.meta.glob("./aws-exports.js", { eager: true, import: "default" });
if (configs["./aws-exports.js"]) {
  Amplify.configure(configs["./aws-exports.js"]);
}

smoothscroll.polyfill();

const app = createApp(App);

app.use(createPinia());
app.use(router)


app.mount("#app");
