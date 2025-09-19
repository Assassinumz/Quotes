import axios from 'axios';

const PROD = 'http://34.100.232.54'
const DEV = 'http://localhost:8000'
const ANDROID_DEV = 'http://10.0.2.2:8000'

const URL = PROD

export const instance = axios.create({
  baseURL: URL,
});
