import {submitForm} from "../src/app/components/RosterForm";
import 'cross-fetch/polyfill';


test("should send request to the server successfully", async () => {
    const defaultFormState = {
    playerid: 'A',
    jersey: '12',
    fname: 'A',
    sname: 'A',
    position: 'RW',
    birthday: '2000-12-12',
    weight: '100',
    height: '190',
    birthcity: 'Minsk',
    birthstate: 'BY'
  };

  let res = await submitForm(defaultFormState);

  expect(res.status).toBe(201);
});

test("should send request to the server with falure 500", async () => {
    const defaultFormState = {
    playerid: 'Ab',
    jersey: '13',
    fname: 'A',
    sname: 'A',
    position: 'RW',
    birthday: '2000-12-12',
    weight: '70',
    height: '190',
    birthcity: 'Minsk',
    birthstate: 'BY'
  };

  let res = await submitForm(defaultFormState);

  expect(res.status).toBe(500);
})