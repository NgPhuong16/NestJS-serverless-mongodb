import { HydratedDocument, Model, ProjectionType, QueryOptions } from 'mongoose';

interface FindOptions<T> {
  projection?: ProjectionType<T>;
  options?: QueryOptions<T>;
  lean?: boolean;
  filter?: Partial<T>;
}

export class BaseRepository<TDoc extends HydratedDocument<any>> {
  constructor(protected readonly model: Model<TDoc>) {}
  private buildQueryOptions(opt: FindOptions<TDoc>) {
    const { projection = {}, options = {}, lean = false, filter = {} } = opt;
    const newOptions = { ...options, lean };
    return { projection, options: newOptions, filter };
  }

  async isExists(id: string): Promise<boolean> {
    const exists = await this.model.exists({ _id: id });
    return !!exists;
  }

  async findById({ id, opt }: { id: string; opt?: FindOptions<TDoc> }): Promise<TDoc | null> {
    const { projection, options } = this.buildQueryOptions(opt);
    return await this.model.findById(id, projection, options).exec();
  }

  async find(opt: FindOptions<TDoc>): Promise<TDoc[]> {
    const { filter, projection, options } = this.buildQueryOptions(opt);
    return await this.model.find(filter, projection, options).exec();
  }

  async count(filter?: FindOptions<TDoc>['filter']): Promise<number> {
    return await this.model.countDocuments(filter).exec();
  }
  async create(doc: Partial<TDoc>): Promise<TDoc> {
    const createdDoc = new this.model(doc);
    return await createdDoc.save();
  }

  async update({ id, data }: { id: string; data: Partial<TDoc> }): Promise<TDoc | null> {
    const updatedDoc = await this.model.findByIdAndUpdate(id, data, { new: true }).exec();
    return updatedDoc;
  }

  async delete(id: string) {
    const deletedDoc = await this.model.findByIdAndDelete(id).exec();
    return deletedDoc;
  }
}
