namespace Terrasoft.Configuration
{
    using System;
    using Terrasoft.Common;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    /* Backend validation for the Yacht object: runs for EVERY save
       (page, OData, DataService, processes) - but not for direct Insert/Update/Select queries. */
    [EntityEventListener(SchemaName = "UsrYacht")]
    public class YachtEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaving(object sender, EntityBeforeEventArgs e)
        {
            base.OnSaving(sender, e);
            Entity yacht = (Entity)sender;
            /* Our price column is UsrPricePerDay (the course's UsrPrice was deleted on Day 5) */
            decimal price = yacht.GetTypedColumnValue<decimal>("UsrPricePerDay");
            /* Limits come from bound system settings (no hard-coded values):
               UsrYachtMaxPrice "Yacht maximum price" and UsrYachtminPrice "Yacht minimum price" (also used by the page validator).
               A limit of 0 or less means "not set" and is skipped. */
            decimal maxPrice = GetDecimalSetting(yacht.UserConnection, "UsrYachtMaxPrice");
            decimal minPrice = GetDecimalSetting(yacht.UserConnection, "UsrYachtminPrice");
            if (maxPrice > 0 && price > maxPrice)
            {
                e.IsCanceled = true;
                string messageTemplate = new LocalizableString(yacht.UserConnection.ResourceStorage,
                    "UsrYachtEvents", "LocalizableStrings.ValueIsTooBig.Value").ToString();
                string message = string.Format(messageTemplate, maxPrice.ToString("N0") + " EUR");
                throw new Exception(message);
            }
            if (minPrice > 0 && price < minPrice)
            {
                e.IsCanceled = true;
                string messageTemplate = new LocalizableString(yacht.UserConnection.ResourceStorage,
                    "UsrYachtEvents", "LocalizableStrings.ValueIsTooSmall.Value").ToString();
                string message = string.Format(messageTemplate, minPrice.ToString("N0") + " EUR");
                throw new Exception(message);
            }
        }

        private static decimal GetDecimalSetting(Terrasoft.Core.UserConnection userConnection, string code)
        {
            object value = Terrasoft.Core.Configuration.SysSettings.GetValue(userConnection, code);
            return value == null ? 0m : Convert.ToDecimal(value);
        }
    }
}
