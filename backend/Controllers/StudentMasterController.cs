using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using student.api.Model;
using System.Net.NetworkInformation;

namespace student.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors("CorsPolicy")]
    public class StudentMasterController : ControllerBase
    {
        private readonly StudentDbContext _context;

        public StudentMasterController(StudentDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetStudents()
        {
            var students = _context.Students.ToList();
            return Ok(students);
        }

        [HttpPost]
        public IActionResult AddStudent(Student student)
        {
            _context.Students.Add(student);
            _context.SaveChanges();

            return Ok(student);
        }

        [HttpPut]
        public IActionResult UpdateStudent (Student student)
        {
            var record = _context.Students.Find(student.studentId);
            if (record == null)
            {
                var notFoundRespone = new
                {
                    Status = "Error",
                    Message = "Student not found."
                };
                return NotFound(notFoundRespone);
            }
            else
            {
                record.studName = student.studName;
                record.email = student.email;
                record.city = student.city;
                record.mobileNo = student.mobileNo;
                record.state = student.state;
                record.addressLine1 = student.addressLine1;
                record.addressLine2 = student.addressLine2;
                _context.SaveChanges();
                return Ok(record);
               
            }
        }


        [HttpDelete("{id}")]
        public IActionResult DeleteStudent (int id)
        {
            var record = _context.Students.Find(id);

            if(record != null)
            {
                _context.Students.Remove(record);
                _context.SaveChanges();
                return Ok(record);
            }
            else
            {
                var notFoundRespone = new
                {
                    Status = "Error",
                    Message = "Student not found."
                };
                return NotFound(notFoundRespone);
            }



        }
    }
}
