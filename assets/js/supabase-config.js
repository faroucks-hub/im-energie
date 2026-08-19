/* IME Supabase CRM Config - V390
   This file connects the public website to the CRM lead table.
   Only the anon public key is used here. Keep RLS enabled and allow INSERT only.
*/
window.IME_SUPABASE = {
  url: "https://yoedqnamhetdaqcriacv.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvZWRxbmFtaGV0ZGFxY3JpYWN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk0NzI4MDksImV4cCI6MjA5NTA0ODgwOX0.pz_SlEqvp39eofZNk8lmPdqAxBCZ9mSI2Zcv81lFru4",
  leadsTable: "website_leads",
  catalogueProductsTable: "catalogue_products"
};
