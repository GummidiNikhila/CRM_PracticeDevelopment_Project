define("UsrYacht_FormPage", /**SCHEMA_DEPS*/["@creatio-devkit/common"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "SaveButton",
				"values": {
					"size": "large",
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "GeneralInfoTabContainer",
				"values": {
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"visible": true,
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "transparent",
					"borderRadius": "none",
					"alignItems": "stretch"
				}
			},
			{
				"operation": "insert",
				"name": "PushMeButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(PushMeButton_caption)#",
					"color": "outline",
					"size": "large",
					"clicked": {
						"request": "usr.PushButtonRequest"
					},
					"iconPosition": "left-icon",
					"visible": true,
					"clickMode": "default",
					"icon": "copilot-rewrite-friendly-icon"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Input_iystq2f",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrColumn18_txv2mmo",
					"control": "$PDS_UsrColumn18_txv2mmo",
					"placeholder": "",
					"tooltip": "",
					"readonly": false,
					"multiline": false,
					"labelPosition": "auto"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Price",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrPrice_vk9kql4",
					"control": "$PDS_UsrPrice_vk9kql4",
					"readonly": false,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": ""
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "UsrImage",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ImageInput",
					"labelPosition": "auto",
					"label": "$Resources.Strings.UsrImage",
					"value": "$UsrImage",
					"size": "large",
					"borderRadius": "medium",
					"positioning": "cover",
					"visible": true,
					"readonly": false,
					"tooltip": ""
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Input_010ouki",
				"values": {
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrYachtNumber_s8pczhc",
					"control": "$PDS_UsrYachtNumber_s8pczhc",
					"placeholder": "",
					"tooltip": "",
					"readonly": true,
					"multiline": false,
					"labelPosition": "auto",
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"visible": true
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "UsrTicketPrice",
				"values": {
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrTicketPrice_h0ik8ip",
					"control": "$PDS_UsrTicketPrice_h0ik8ip",
					"readonly": false,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": "",
					"visible": false,
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 5,
						"rowSpan": 1
					}
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "UsrLength",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.UsrLength",
					"labelPosition": "auto",
					"control": "$UsrLength"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "UsrCaptain",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.UsrCaptain",
					"labelPosition": "auto",
					"control": "$UsrCaptain",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"listActions": [],
					"controlActions": []
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "UsrCrewCount",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.UsrCrewCount",
					"labelPosition": "auto",
					"control": "$UsrCrewCount"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "UsrDriveType",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.UsrDriveType",
					"labelPosition": "auto",
					"control": "$UsrDriveType",
					"isAddAllowed": false,
					"showValueAsLink": false,
					"listActions": [],
					"controlActions": [],
					"visible": true,
					"readonly": false,
					"placeholder": "",
					"tooltip": "",
					"secondaryDisplayValue": "Description"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "UsrPassengerCount",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.UsrPassengerCount",
					"labelPosition": "auto",
					"control": "$UsrPassengerCount"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "UsrStatus",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.UsrStatus",
					"labelPosition": "auto",
					"control": "$UsrStatus",
					"isAddAllowed": false,
					"showValueAsLink": false,
					"listActions": [],
					"controlActions": [],
					"visible": true,
					"readonly": false,
					"placeholder": "",
					"tooltip": "",
					"valueDetails": "$UsrStatus_ValueDetails"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "UsrComment",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"multiline": true,
					"label": "$Resources.Strings.UsrComment",
					"labelPosition": "above",
					"control": "$UsrComment",
					"visible": true,
					"readonly": false,
					"placeholder": "",
					"tooltip": ""
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "UsrManager",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 4,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.UsrManager",
					"labelPosition": "auto",
					"control": "$UsrManager",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"listActions": [],
					"controlActions": []
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Categories",
				"values": {
					"type": "crt.MultiSelect",
					"label": "#ResourceString(Categories_label)#",
					"labelPosition": "above",
					"placeholder": "",
					"tooltip": "",
					"visible": true,
					"recordId": "$Id_ypr9oeq",
					"recordRelationColumnName": "UsrYacht",
					"selectSchemaName": "UsrCategoryInYacht",
					"selectColumnName": "UsrCategory",
					"layoutConfig": {
						"column": 1,
						"row": 5,
						"colSpan": 2,
						"rowSpan": 1
					},
					"required": false
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "CaptainEmail",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 6,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.EmailInput",
					"label": "#ResourceString(CaptainEmail_label)#",
					"labelPosition": "auto",
					"control": "$UsrCaptainEmail",
					"readonly": true,
					"placeholder": "",
					"tooltip": "",
					"visible": true
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 9
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes"
				],
				"values": {
					"UsrLength": {
						"modelConfig": {
							"path": "PDS.UsrLength"
						},
						"validators": {
							"MySuperValidator": {
								"type": "usr.YTValidator",
								"params": {
									"settingCode": "UsrYachtMinimumLength",
									"message": "#ResourceString(LengthCannotBeLess)#"
								}
							}
						}
					},
					"UsrCaptain": {
						"modelConfig": {
							"path": "PDS.UsrCaptain"
						}
					},
					"UsrManager": {
						"modelConfig": {
							"path": "PDS.UsrManager"
						}
					},
					"UsrCrewCount": {
						"modelConfig": {
							"path": "PDS.UsrCrewCount"
						}
					},
					"UsrPassengerCount": {
						"modelConfig": {
							"path": "PDS.UsrPassengerCount"
						}
					},
					"UsrDriveType": {
						"modelConfig": {
							"path": "PDS.UsrDriveType"
						}
					},
					"UsrStatus": {
						"modelConfig": {
							"path": "PDS.UsrStatus"
						}
					},
					"UsrComment": {
						"modelConfig": {
							"path": "PDS.UsrComment"
						}
					},
					"UsrImage": {
						"modelConfig": {
							"path": "PDS.UsrImage"
						}
					},
					"PDS_UsrColumn18_txv2mmo": {
						"modelConfig": {
							"path": "PDS.UsrName"
						}
					},
					"PDS_UsrPrice_vk9kql4": {
						"modelConfig": {
							"path": "PDS.UsrPricePerDay"
						},
						"validators": {
							"MySuperValidator": {
								"type": "usr.YTValidator",
								"params": {
									"settingCode": "UsrYachtminPrice",
									"message": "#ResourceString(PriceCannotBeLess)#"
								}
							}
						}
					},
					"UsrManager_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"UsrStatus_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"UsrStatus_ValueDetails": {
						"modelConfig": {
							"path": "PDS.UsrStatusDescription"
						}
					},
					"UsrDriveType_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrYachtNumber_s8pczhc": {
						"modelConfig": {
							"path": "PDS.UsrYachtNumber"
						}
					},
					"Id_ypr9oeq": {
						"modelConfig": {
							"path": "PDS.Id"
						}
					},
					"PDS_UsrTicketPrice_h0ik8ip": {
						"modelConfig": {
							"path": "PDS.UsrTicketPrice"
						}
					},
					"UsrCaptainEmail": {
						"modelConfig": {
							"path": "PDS.UsrCaptainEmail"
						}
					}
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [],
				"values": {
					"primaryDataSourceName": "PDS"
				}
			},
			{
				"operation": "merge",
				"path": [
					"dataSources"
				],
				"values": {
					"PDS": {
						"type": "crt.EntityDataSource",
						"config": {
							"entitySchemaName": "UsrYacht",
							"attributes": {
								"UsrStatusDescription": {
									"path": "UsrStatus.Description",
									"type": "ForwardReference"
								},
								"UsrCaptainEmail": {
									"path": "UsrCaptain.Email",
									"type": "ForwardReference"
								}
							}
						},
						"scope": "page"
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				/* Handler 1: our own (custom) request, sent by the "Push me" button */
				request: "usr.PushButtonRequest",
				handler: async (request, next) => {
					console.log("Button works...");
					Terrasoft.showInformation("My button was pressed.");
					/* READ a page attribute (salted name of the Price per day field) */
					var price = await request.$context.PDS_UsrPrice_vk9kql4;
					console.log("Price = ", price);
					/* WRITE a page attribute (Comment field) */
					request.$context.UsrComment = "comment from JS code!";
					/* Pass the request on to the next handler in the chain */
					return next?.handle(request);
				}
			},
			{
				/* Handler 2: out-of-the-box request, fires on EVERY page attribute change */
				request: "crt.HandleViewModelAttributeChangeRequest",
				handler: async (request, next) => {
					/* React only to Price per day or Passenger count, otherwise endless loop */
					if (request.attributeName === "PDS_UsrPrice_vk9kql4" ||
						request.attributeName === "UsrPassengerCount") {
						var price = await request.$context.PDS_UsrPrice_vk9kql4;
						var passengers = await request.$context.UsrPassengerCount;
						/* Guard: no division by zero */
						if (passengers > 0) {
							var ticketPrice = price / passengers;
							request.$context.PDS_UsrTicketPrice_h0ik8ip = ticketPrice;
						}
					}
					return next?.handle(request);
				}
			}
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{
			/* Our own validator: minimum comes from a SYSTEM SETTING (settingCode), not hardcoded */
			"usr.YTValidator": {
				validator: function (config) {
					return async function (control) {
						let value = control.value;
						/* getByCode returns a Promise, so we await it (that is why the function is async) */
						let setting = await new sdk.SysSettingsService().getByCode(config.settingCode);
						let minValue = setting.value;
						let valueIsCorrect = value >= minValue;
						var result;
						if (valueIsCorrect) {
							result = null;
						} else {
							result = {
								"usr.YTValidator": {
									message: config.message
								}
							};
						}
						return result;
					};
				},
				params: [
					{
						name: "settingCode"
					},
					{
						name: "message"
					}
				],
				async: true
			}
		}/**SCHEMA_VALIDATORS*/
	};
});