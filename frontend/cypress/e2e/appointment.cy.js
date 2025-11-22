describe('Appointment Flow', () => {
    // Handle uncaught exceptions from the application
    Cypress.on('uncaught:exception', (err, runnable) => {
        // Returning false here prevents Cypress from failing the test
        return false;
    });

    it('should allow a patient to book an appointment', () => {
        // Visit appointments page
        cy.visit('/appointments');

        // Wait for page to load
        cy.get('h2').contains('Appointments').should('be.visible');
        cy.wait(1000); // Show appointments page

        // Click New Appointment button
        cy.contains('New Appointment').click();

        // Verify URL
        cy.url().should('include', '/appointments/new');

        // Wait for the form to load and doctors to be fetched
        cy.get('select', { timeout: 10000 }).should('be.visible');

        // Wait to show the empty form
        cy.wait(1500);

        // Fill form - Patient ID (type slowly)
        cy.get('input[type="text"]').type('1', { delay: 200 });
        cy.wait(800);

        // Select doctor (slowly)
        cy.get('select').select(1);
        cy.wait(1000);

        // Select date (tomorrow) - type slowly
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dateStr = tomorrow.toISOString().split('T')[0];
        cy.get('input[type="date"]').type(dateStr, { delay: 100 });
        cy.wait(800);

        // Select time - type slowly
        cy.get('input[type="time"]').type('10:00', { delay: 150 });
        cy.wait(800);

        // Enter reason - type slowly to show each character
        cy.get('textarea').type('Cypress Test Appointment', { delay: 100 });
        cy.wait(1500);

        // Pause before submitting to show completed form
        cy.wait(1000);

        // Submit
        cy.contains('Create Appointment').click();

        // Wait to show the submission process
        cy.wait(1000);

        // Verify redirection and success message
        cy.url({ timeout: 10000 }).should('include', '/appointments?success=true');
        cy.contains('Appointment created successfully').should('be.visible');

        // Verify appointment in list
        cy.contains('Cypress Test Appointment').should('be.visible');

        // Wait to show the final success state
        cy.wait(3000);
    });
});
