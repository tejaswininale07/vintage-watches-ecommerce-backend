'use strict';

import { DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    //Modify the "image_url" in the products table
                                        //tablename   columnName
    return queryInterface.changeColumn('products', 'image_url', {
      //change the data type from STRING(limited length) to TEXT (for longer image URLs or base64 data)
      type:DataTypes.TEXT,

      //ALLOW NULL values in this column
      allowNull:true,
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    //Revert the column type back to STRING if the migration is undone

    return queryInterface.changeColumn('products', 'image_url',{
      type:DataTypes.STRING,
      allowNull:true,
    })
  },
};
