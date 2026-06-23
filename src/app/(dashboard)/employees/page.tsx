import PageHeader from "@/components/ui/page-header";
import EmployeeCard from "@/components/employees/employee-card";

const employees = [
  {
    name: "Andrea Torres",
    role: "VIP Specialist",
    rating: 4.9,
    services: 158,
    online: true,
  },

  {
    name: "Fernanda Ruiz",
    role: "Massage Therapist",
    rating: 4.8,
    services: 201,
    online: true,
  },

  {
    name: "Valeria Gómez",
    role: "Escort Premium",
    rating: 5.0,
    services: 94,
    online: false,
  },

  {
    name: "Camila López",
    role: "VIP Specialist",
    rating: 4.7,
    services: 131,
    online: true,
  },
];

export default function EmployeesPage() {
  return (
    <>
      <PageHeader
        title="Employees"
        description="Manage employees and monitor performance."
      />

      <div
        className="
        grid
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
        "
      >
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.name}
            {...employee}
          />
        ))}
      </div>
    </>
  );
}