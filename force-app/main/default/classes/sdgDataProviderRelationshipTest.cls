/*
 * Copyright (c) 2018, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/BSD-3-Clause
 */
/*********************************************************************************
**  Date (DD-MM-YYYY)    Author           Description of Action
**  28-07-2021           Lakshya Kanchan  1. Modified req.FieldSetName in getDataFieldSet() to resolve namespace issue.
*********************************************************************************/
@isTest
public class sdgDataProviderRelationshipTest {

    private static testmethod void isSelectableTest()
    {
        system.assertequals(false, sdgDataProviderRelationship.isUserSelectable(), 'sdgDataProviderRelationshipTest:isUserSelectable Should not be userSelectable');

    }
    static testMethod void loadSDG()
    {
        //create an sdg
        String sdgid = sdgTestData.GenerateTestSampleData();

        test.startTest();
        SDG s = sdgDataProviderFactory.LoadSDG(sdgDataProviderType.Relationship.name(),sdgid,sdgNamespaceUtility2.GetNamespace() + 'SDGFields__r', '');

        //Should be only the ID field - as the fieldset won't exist
        system.assertEquals(1, s.SDGFields.size(), 'Fields on relationship data provider (default fieldset)');
        system.assertEquals(null, s.SDGActions, 'No actions on relationship data provider');

        test.stopTest();

    }
    static testMethod void getDataFieldSet()
    {
        Id sdgid = sdgTestData.GenerateTestSampleData();

        test.startTest();

        SDGREquest req = new SDGRequest();
        req.SDGTag = sdgDataProviderType.Relationship + ':';
        //Modified by Lakshya on 20210721 to resolve Navatar Common v2 deployment issue in PE4.7
		//Before : req.FieldSetName = sdgNamespaceUtility2.GetNamespace() +'default';
		req.FieldSetName = 'default';
        req.ParentRecordID = sdgid;
        req.RelationshipName = sdgNamespaceUtility2.GetNamespace() + 'SDGFields__r';
        req.pageid=1;
        req.pagesize=5;
        sdgresult sr = sdgDataProviderFactory.getData(req);

        system.assertEquals(2, sr.FullQueryCount, 'Two rows in test data');


        test.stopTest();

    }
    static testMethod void getDataDefault()
    {
        Id sdgid = sdgTestData.GenerateTestSampleData();

        test.startTest();

        SDGREquest req = new SDGRequest();
        req.SDGTag = sdgDataProviderType.Relationship + ':';
        req.FieldSetName = '';
        req.ParentRecordID = sdgid;
        req.RelationshipName = sdgNamespaceUtility2.GetNamespace() + 'SDGFields__r';
        req.pageid=1;
        req.pagesize=5;
        sdgresult sr = sdgDataProviderFactory.getData(req);

        system.assertEquals(2, sr.FullQueryCount, 'Two rows in test data');


        test.stopTest();

    }
}