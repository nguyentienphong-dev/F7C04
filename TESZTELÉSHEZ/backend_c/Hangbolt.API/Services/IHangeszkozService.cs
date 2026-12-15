using Hangbolt.API.Models;

namespace Hangbolt.API.Services;

public interface IHangeszkozService
{
    List<Hangeszkoz> GetAll();
    int Delete(int id);
}
