import { test as base } from '@playwright/test';
import { PaymentPage } from '../pages/payment.page';
import { PaymentClient } from '../api/payment.client';
export const test=base.extend<{paymentPage:PaymentPage;payments:PaymentClient}>({
 paymentPage:async({page},use)=>{await use(new PaymentPage(page));},
 payments:async({request},use)=>{await use(new PaymentClient(request));}
});
export {expect} from '@playwright/test';