import bcrypt from "bcrypt";
import db from "./config/db.js";

/**
 * Seed the database with initial data
 */
export const seedDatabase = async () => {
  try {
    console.log("🌱 Starting database seeding...");

    // Clear existing data (in reverse order of dependencies)
    await db.query("SET FOREIGN_KEY_CHECKS = 0");
    await db.query("TRUNCATE TABLE Timeoffs");
    await db.query("TRUNCATE TABLE Timeoff_types");
    await db.query("TRUNCATE TABLE Employees");
    await db.query("TRUNCATE TABLE Services");
    await db.query("TRUNCATE TABLE Users");
    await db.query("SET FOREIGN_KEY_CHECKS = 1");

    console.log("✓ Cleared existing data");

    // 1. Seed Users
    const hashedPassword = await bcrypt.hash("password123", 10);
    const users = [
      {
        email: "admin@cisco.com",
        password: hashedPassword,
        fullname: "Admin User",
      },
      {
        email: "john.doe@cisco.com",
        password: hashedPassword,
        fullname: "John Doe",
      },
      {
        email: "jane.smith@cisco.com",
        password: hashedPassword,
        fullname: "Jane Smith",
      },
      {
        email: "bob.wilson@cisco.com",
        password: hashedPassword,
        fullname: "Bob Wilson",
      },
    ];

    for (const user of users) {
      await db.execute(
        "INSERT INTO Users (email, password, fullname) VALUES (?, ?, ?)",
        [user.email, user.password, user.fullname],
      );
    }
    console.log(`✓ Seeded ${users.length} users`);

    // 2. Seed Services (without responsible_id initially)
    const services = [
      { label: "Engineering" },
      { label: "Human Resources" },
      { label: "Sales" },
      { label: "Marketing" },
      { label: "Finance" },
      { label: "IT Support" },
    ];

    const serviceIds = [];
    for (const service of services) {
      const [result] = await db.execute(
        "INSERT INTO Services (label, responsible_id) VALUES (?, NULL)",
        [service.label],
      );
      serviceIds.push(result.insertId);
    }
    console.log(`✓ Seeded ${services.length} services`);

    // 3. Seed Employees
    const employees = [
      {
        service_id: serviceIds[0],
        employee_number: "MEM0001",
        first_name: "Alice",
        last_name: "Johnson",
        address: "123 Main St, San Francisco, CA",
        hiring_date: "2020-01-15",
        phone_number: "+1-415-555-0101",
        email: "alice.johnson@cisco.com",
        salary: 95000,
        photo_url: "https://i.pravatar.cc/150?img=1",
        job_title: "Senior Software Engineer",
        cin_number: "401011062472",
      },
      {
        service_id: serviceIds[0],
        employee_number: "MEM0002",
        first_name: "Michael",
        last_name: "Chen",
        address: "456 Oak Ave, San Jose, CA",
        hiring_date: "2019-03-22",
        phone_number: "+1-408-555-0102",
        email: "michael.chen@cisco.com",
        salary: 110000,
        photo_url: "https://i.pravatar.cc/150?img=12",
        job_title: "Engineering Manager",
        cin_number: "401041062472",
      },
      {
        service_id: serviceIds[1],
        employee_number: "MEM0003",
        first_name: "Sarah",
        last_name: "Williams",
        address: "789 Pine Rd, Palo Alto, CA",
        hiring_date: "2021-06-10",
        phone_number: "+1-650-555-0103",
        email: "sarah.williams@cisco.com",
        salary: 75000,
        photo_url: "https://i.pravatar.cc/150?img=5",
        job_title: "HR Specialist",
        cin_number: "401020654721",
      },
      {
        service_id: serviceIds[1],
        employee_number: "MEM0004",
        first_name: "David",
        last_name: "Martinez",
        address: "321 Elm St, Mountain View, CA",
        hiring_date: "2018-09-05",
        phone_number: "+1-650-555-0104",
        email: "david.martinez@cisco.com",
        salary: 85000,
        photo_url: "https://i.pravatar.cc/150?img=13",
        job_title: "HR Manager",
        cin_number: "401011456210",
      },
      {
        service_id: serviceIds[2],
        employee_number: "MEM0005",
        first_name: "Emma",
        last_name: "Davis",
        address: "654 Maple Dr, Sunnyvale, CA",
        hiring_date: "2022-01-20",
        phone_number: "+1-408-555-0105",
        email: "emma.davis@cisco.com",
        salary: 80000,
        photo_url: "https://i.pravatar.cc/150?img=9",
        job_title: "Sales Representative",
        cin_number: "401020632145",
      },
      {
        service_id: serviceIds[2],
        employee_number: "MEM0006",
        first_name: "James",
        last_name: "Brown",
        address: "987 Cedar Ln, Santa Clara, CA",
        hiring_date: "2017-11-12",
        phone_number: "+1-408-555-0106",
        email: "james.brown@cisco.com",
        salary: 95000,
        photo_url: "https://i.pravatar.cc/150?img=14",
        job_title: "Sales Manager",
        cin_number: "401011421320",
      },
      {
        service_id: serviceIds[3],
        employee_number: "MEM0007",
        first_name: "Olivia",
        last_name: "Garcia",
        address: "147 Birch St, Cupertino, CA",
        hiring_date: "2021-04-15",
        phone_number: "+1-408-555-0107",
        email: "olivia.garcia@cisco.com",
        salary: 70000,
        photo_url: "https://i.pravatar.cc/150?img=10",
        job_title: "Marketing Coordinator",
        cin_number: "401020145230",
      },
      {
        service_id: serviceIds[4],
        employee_number: "MEM0008",
        first_name: "William",
        last_name: "Miller",
        address: "258 Willow Way, San Mateo, CA",
        hiring_date: "2019-08-30",
        phone_number: "+1-650-555-0108",
        email: "william.miller@cisco.com",
        salary: 90000,
        photo_url: "https://i.pravatar.cc/150?img=15",
        job_title: "Financial Analyst",
        cin_number: "401011245120",
      },
      {
        service_id: serviceIds[5],
        employee_number: "MEM0009",
        first_name: "Sophia",
        last_name: "Rodriguez",
        address: "369 Spruce Ave, Redwood City, CA",
        hiring_date: "2020-12-01",
        phone_number: "+1-650-555-0109",
        email: "sophia.rodriguez@cisco.com",
        salary: 75000,
        photo_url: "https://i.pravatar.cc/150?img=16",
        job_title: "IT Support Specialist",
        cin_number: "401011452120",
      },
      {
        service_id: serviceIds[5],
        employee_number: "MEM0010",
        first_name: "Daniel",
        last_name: "Lopez",
        address: "741 Ash Blvd, Foster City, CA",
        hiring_date: "2018-05-18",
        phone_number: "+1-650-555-0110",
        email: "daniel.lopez@cisco.com",
        salary: 85000,
        photo_url: "https://i.pravatar.cc/150?img=17",
        job_title: "IT Manager",
        cin_number: "401020321456",
      },
    ];

    const employeeIds = [];
    for (const emp of employees) {
      const [result] = await db.execute(
        `INSERT INTO Employees 
        (service_id, employee_number, first_name, last_name, address, hiring_date, phone_number, email, salary, photo_url, job_title, cin_number)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          emp.service_id,
          emp.employee_number,
          emp.first_name,
          emp.last_name,
          emp.address,
          emp.hiring_date,
          emp.phone_number,
          emp.email,
          emp.salary,
          emp.photo_url,
          emp.job_title,
          emp.cin_number,
        ],
      );
      employeeIds.push(result.insertId);
    }
    console.log(`✓ Seeded ${employees.length} employees`);

    // 4. Update Services with responsible_id (managers)
    await db.execute(
      "UPDATE Services SET responsible_id = ? WHERE service_id = ?",
      [employeeIds[1], serviceIds[0]],
    ); // Michael Chen - Engineering Manager
    await db.execute(
      "UPDATE Services SET responsible_id = ? WHERE service_id = ?",
      [employeeIds[3], serviceIds[1]],
    ); // David Martinez - HR Manager
    await db.execute(
      "UPDATE Services SET responsible_id = ? WHERE service_id = ?",
      [employeeIds[5], serviceIds[2]],
    ); // James Brown - Sales Manager
    await db.execute(
      "UPDATE Services SET responsible_id = ? WHERE service_id = ?",
      [employeeIds[9], serviceIds[5]],
    ); // Daniel Lopez - IT Manager
    console.log("✓ Updated service responsibilities");

    // 5. Seed Timeoff Types
    const timeoffTypes = [
      { label: "Vacation" },
      { label: "Sick Leave" },
      { label: "Personal Day" },
      { label: "Maternity/Paternity Leave" },
      { label: "Bereavement" },
      { label: "Unpaid Leave" },
    ];

    const timeoffTypeIds = [];
    for (const type of timeoffTypes) {
      const [result] = await db.execute(
        "INSERT INTO Timeoff_types (label) VALUES (?)",
        [type.label],
      );
      timeoffTypeIds.push(result.insertId);
    }
    console.log(`✓ Seeded ${timeoffTypes.length} timeoff types`);

    // 6. Seed Timeoffs
    const timeoffs = [
      {
        employee_id: employeeIds[0],
        timeoff_type_id: timeoffTypeIds[0],
        start_date: "2024-12-20",
        end_date: "2024-12-27",
        duration: 8,
        status: "Approved",
      },
      {
        employee_id: employeeIds[1],
        timeoff_type_id: timeoffTypeIds[1],
        start_date: "2024-11-15",
        end_date: "2024-11-16",
        duration: 2,
        status: "Approved",
      },
      {
        employee_id: employeeIds[2],
        timeoff_type_id: timeoffTypeIds[2],
        start_date: "2024-11-22",
        end_date: null,
        duration: 1,
        status: "Pending",
      },
      {
        employee_id: employeeIds[3],
        timeoff_type_id: timeoffTypeIds[0],
        start_date: "2025-01-10",
        end_date: "2025-01-15",
        duration: 6,
        status: "Pending",
      },
      {
        employee_id: employeeIds[4],
        timeoff_type_id: timeoffTypeIds[1],
        start_date: "2024-11-05",
        end_date: "2024-11-06",
        duration: 2,
        status: "Approved",
      },
      {
        employee_id: employeeIds[5],
        timeoff_type_id: timeoffTypeIds[0],
        start_date: "2024-12-23",
        end_date: "2025-01-02",
        duration: 11,
        status: "Approved",
      },
      {
        employee_id: employeeIds[6],
        timeoff_type_id: timeoffTypeIds[2],
        start_date: "2024-11-29",
        end_date: null,
        duration: 1,
        status: "Approved",
      },
      {
        employee_id: employeeIds[7],
        timeoff_type_id: timeoffTypeIds[0],
        start_date: "2025-02-14",
        end_date: "2025-02-18",
        duration: 5,
        status: "Pending",
      },
      {
        employee_id: employeeIds[8],
        timeoff_type_id: timeoffTypeIds[1],
        start_date: "2024-11-08",
        end_date: "2024-11-09",
        duration: 2,
        status: "Approved",
      },
      {
        employee_id: employeeIds[9],
        timeoff_type_id: timeoffTypeIds[3],
        start_date: "2025-03-01",
        end_date: "2025-04-15",
        duration: 46,
        status: "Approved",
      },
    ];

    for (const timeoff of timeoffs) {
      await db.execute(
        `INSERT INTO Timeoffs (employee_id, timeoff_type_id, start_date, end_date, duration, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          timeoff.employee_id,
          timeoff.timeoff_type_id,
          timeoff.start_date,
          timeoff.end_date,
          timeoff.duration,
          timeoff.status,
        ],
      );
    }
    console.log(`✓ Seeded ${timeoffs.length} timeoffs`);

    console.log("\n✅ Database seeding completed successfully!");
    console.log("\nDefault user credentials:");
    console.log("  Email: admin@cisco.com");
    console.log("  Password: password123");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
};

// Run seed if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log("\n👋 Seeding complete. Exiting...");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Failed to seed database:", err);
      process.exit(1);
    });
}
