CREATE OR ALTER VIEW UsrVwContactAgeDays
AS
SELECT
    c.Id                                    AS Id,
    c.CreatedOn                             AS CreatedOn,
    c.CreatedById                           AS CreatedById,
    c.ModifiedOn                            AS ModifiedOn,
    c.ModifiedById                          AS ModifiedById,
    c.ProcessListeners                      AS ProcessListeners,
    c.Id                                    AS UsrId,
    c.Name                                  AS UsrName,
    c.BirthDate                             AS UsrBirthDate,
    DATEDIFF(DAY, c.BirthDate, GETDATE())   AS UsrAgeDays,
    c.Id                                    AS UsrContactId
FROM Contact c
