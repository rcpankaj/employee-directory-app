import { useParams } from 'react-router';

function EditEmployeePage() {
  // useParams reads the ":id" part of the URL, for example "5" in "/employees/5/edit"
  const { id } = useParams();

  return (
    <section>
      <h1 className="text-2xl font-bold">Edit employee</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        The edit form will appear here for employee #{id}.
      </p>
    </section>
  );
}

export default EditEmployeePage;
