import {fetchData} from "../src/app/pages/index"
import 'cross-fetch/polyfill';

test("should recive data", async () => {
    expect(fetchData()).toBeDefined();
})