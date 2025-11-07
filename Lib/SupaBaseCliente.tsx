import { createClient } from "@supabase/supabase-js";
const supabaseUrl =  'https://mtdxmesovpliyrewtmwx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10ZHhtZXNvdnBsaXlyZXd0bXd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MzExODEsImV4cCI6MjA3ODEwNzE4MX0.MX30gaikIp8miDvFaDKaWe050SWwEzKcH7OraCPvokQ';
export const supabase = createClient(supabaseUrl, supabaseKey);